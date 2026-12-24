import {
  supabase,
  isSupabaseConfigured,
  STORAGE_BUCKET,
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
} from "../lib/supabase.js";
import {
  STORAGE_LIMITS,
  MAX_LINK_CHARS_HARD,
  makeGiftId,
} from "../data/constants.js";
import { normalizeGift, decodeGift, buildGiftUrl } from "../utils/giftEncoding.js";
import { validateUploadFile, extensionForMime } from "../utils/fileValidation.js";
import { sanitizeText } from "../utils/validation.js";

export const getStorageMode = () => (isSupabaseConfigured ? "supabase" : "link");

function randomObjectName(extension) {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  const token = btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return `${token}.${extension}`;
}

function dataUrlToBlob(dataUrl) {
  const [header, base64] = String(dataUrl).split(",");
  const mime = (header.match(/data:([^;]+)/) || [])[1] || "image/jpeg";
  const bin = atob(base64 || "");
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

function uploadWithProgress(path, blob, filename, onProgress, signal) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const encodedPath = path.split("/").map(encodeURIComponent).join("/");
    xhr.open("POST", `${SUPABASE_URL}/storage/v1/object/${encodeURIComponent(STORAGE_BUCKET)}/${encodedPath}`, true);
    xhr.setRequestHeader("Authorization", `Bearer ${SUPABASE_ANON_KEY}`);
    xhr.setRequestHeader("apikey", SUPABASE_ANON_KEY);
    xhr.setRequestHeader("x-upsert", "false");
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(event.loaded / event.total);
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve();
      else reject(new Error(`upload_failed_${xhr.status}`));
    };
    xhr.onerror = () => reject(new Error("upload_network_error"));
    xhr.onabort = () => reject(new Error("upload_aborted"));
    const onAbort = () => xhr.abort();
    if (signal) {
      if (signal.aborted) { xhr.abort(); return; }
      signal.addEventListener("abort", onAbort, { once: true });
    }
    const done = () => signal?.removeEventListener("abort", onAbort);
    xhr.onloadend = done;
    const form = new FormData();
    form.append("cacheControl", "3600");
    form.append("", blob, filename);
    xhr.send(form);
  });
}

async function uploadOneFile(item, giftId, onFileProgress, signal) {
  const source = item.file || (item.dataUrl ? dataUrlToBlob(item.dataUrl) : null);
  if (!source) throw new Error("missing_file_data");
  const blob = source instanceof Blob ? source : new Blob([source], { type: item.type || "application/octet-stream" });
  const type = blob.type || item.type || "";
  const ext = extensionForMime(type);
  const filename = randomObjectName(ext);
  const path = `${giftId}/${filename}`;

  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (signal?.aborted) throw new Error("upload_aborted");
    try {
      await uploadWithProgress(path, blob, filename, (p) => onFileProgress?.(p), signal);
      return {
        id: item.id || filename,
        name: sanitizeText(item.name || filename, 100),
        type,
        size: blob.size,
        path,
      };
    } catch (err) {
      lastError = err;
      if (err.message === "upload_aborted" || /^upload_failed_4\d\d$/.test(err.message)) break;
      await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  throw lastError || new Error("upload_failed");
}

async function publishToSupabase(gift, { onProgress, signal } = {}) {
  const normalized = normalizeGift(gift, STORAGE_LIMITS.maxFiles);
  const id = makeGiftId();
  const incoming = Array.isArray(gift.photos) ? gift.photos : [];
  if (incoming.length > STORAGE_LIMITS.maxFiles) throw new Error("too_many_files");

  let totalBytes = 0;
  for (const p of incoming) {
    const blob = p.file || (p.dataUrl ? dataUrlToBlob(p.dataUrl) : null);
    if (!blob) throw new Error("missing_file_data");
    const err = await validateUploadFile(blob);
    if (err) throw new Error(err);
    totalBytes += blob.size;
  }
  if (totalBytes > STORAGE_LIMITS.maxTotalBytes) throw new Error("total_too_large");

  const uploaded = [];
  for (let i = 0; i < incoming.length; i++) {
    if (signal?.aborted) throw new Error("upload_aborted");
    const item = incoming[i];
    const blob = item.file || dataUrlToBlob(item.dataUrl);
    const result = await uploadOneFile(
      { ...item, file: blob },
      id,
      (p) => onProgress?.({ phase: "upload", current: i + 1, total: incoming.length, fileProgress: p, progress: (i + p) / incoming.length }),
      signal
    );
    uploaded.push(result);
    onProgress?.({ phase: "upload", current: i + 1, total: incoming.length, fileProgress: 1, progress: (i + 1) / incoming.length });
  }

  onProgress?.({ phase: "save", progress: 1 });
  const row = {
    id,
    schema_version: 1,
    category: normalized.category,
    design: normalized.design,
    card_design: normalized.cardDesign,
    chapters: normalized.chapters,
    recipient_name: normalized.recipientName,
    sender_name: normalized.senderName,
    sender_whatsapp: normalized.senderWhatsApp,
    message: normalized.message,
    photos: uploaded,
    questions: normalized.questions,
    created_at: normalized.createdAt,
  };

  let insertError;
  for (let attempt = 0; attempt < 2; attempt++) {
    const { error } = await supabase.from("gifts").insert(row);
    if (!error) { insertError = null; break; }
    insertError = error;
  }
  if (insertError) throw new Error(`save_failed_${insertError.code || "unknown"}`);

  const origin = typeof window !== "undefined" ? window.location.origin : "https://example.com";
  const base = (import.meta.env.BASE_URL || "/");
  const url = `${origin}${base}gift/${id}`;
  return { id, url, mode: "supabase" };
}

function publishToLink(gift) {
  const { url, length } = buildGiftUrl(gift, window.location.origin);
  if (length > MAX_LINK_CHARS_HARD) throw new Error("link_too_large");
  return { id: gift.id, url, mode: "link" };
}

export async function publishGift(gift, options = {}) {
  return isSupabaseConfigured ? publishToSupabase(gift, options) : publishToLink(gift);
}

async function loadFromSupabase(id) {
  const { data, error } = await supabase.from("gifts").select("*").eq("id", id).maybeSingle();
  if (error || !data) return null;
  const photos = Array.isArray(data.photos) ? data.photos : [];
  const resolved = await Promise.all(photos.map(async (p) => {
    let url = "";
    if (p.path) {
      const { data: signed, error: signError } = await supabase.storage
        .from(STORAGE_BUCKET)
        .createSignedUrl(p.path, 60 * 60 * 24);
      if (!signError && signed?.signedUrl) url = signed.signedUrl;
    }
    return { id: p.id, name: p.name, type: p.type, size: p.size, path: p.path, url };
  }));
  return normalizeGift({
    id: data.id,
    category: data.category,
    design: data.design,
    cardDesign: data.card_design,
    chapters: data.chapters,
    recipientName: data.recipient_name,
    senderName: data.sender_name,
    senderWhatsApp: data.sender_whatsapp,
    message: data.message,
    photos: resolved,
    questions: data.questions,
    createdAt: data.created_at,
  }, STORAGE_LIMITS.maxFiles);
}

export async function loadGift({ id, encoded }) {
  if (isSupabaseConfigured && !encoded) {
    const gift = await loadFromSupabase(id);
    if (!gift) throw new Error("not_found");
    return { gift, mode: "supabase" };
  }
  if (encoded) {
    return { gift: decodeGift(encoded), mode: "link" };
  }
  throw new Error("missing_data");
}
