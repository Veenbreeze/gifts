import LZString from "lz-string";
import { sanitizeText } from "./validation.js";
import { MAX_PHOTOS, MAX_QUESTIONS, MAX_PHOTO_BYTES, MAX_TOTAL_PHOTO_BYTES } from "../data/constants.js";
import { getDefaultCardDesign, isValidCardDesign } from "../data/cardDesigns.js";
import { normalizeChapters } from "../data/chapters.js";

const SCHEMA_VERSION = 1;

function cleanString(v, max) {
  return sanitizeText(typeof v === "string" ? v : "", max);
}

export function normalizeGift(input, maxPhotos = MAX_PHOTOS) {
  const g = input && typeof input === "object" ? input : {};
  const category = cleanString(g.category, 40) || "custom";
  const design = ["premium", "playful", "minimal"].includes(g.design) ? g.design : "premium";
  const cardDesign = isValidCardDesign(category, g.cardDesign)
    ? g.cardDesign
    : getDefaultCardDesign(category);
  const chapters = normalizeChapters(g.chapters);
  const recipientName = cleanString(g.recipientName, 60);
  const senderName = cleanString(g.senderName, 60);
  const senderWhatsApp = cleanString(g.senderWhatsApp, 30).replace(/[^\d+]/g, "");
  const message = cleanString(g.message, 4000);

  const photos = Array.isArray(g.photos) ? g.photos.slice(0, maxPhotos).map((p, i) => {
    const dataUrl = typeof p?.dataUrl === "string" ? p.dataUrl : "";
    const path = typeof p?.path === "string" ? p.path : "";
    const url = typeof p?.url === "string" && /^https:\/\//.test(p.url) ? p.url : "";
    if (dataUrl) {
      if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(dataUrl)) return null;
      const approxBytes = Math.floor((dataUrl.split(",")[1]?.length || 0) * 0.75);
      if (approxBytes > MAX_PHOTO_BYTES * 1.2) return null;
      return { id: cleanString(p.id, 60) || `p${i}`, dataUrl, name: cleanString(p.name, 100) };
    }
    if (path && /^[A-Za-z0-9_-]{16,64}\/[A-Za-z0-9_-]{8,80}\.(jpe?g|png|webp|gif|avif|pdf)$/.test(path)) {
      return {
        id: cleanString(p.id, 60) || `p${i}`,
        path,
        url,
        name: cleanString(p.name, 100),
        type: cleanString(p.type, 60),
        size: Number.isFinite(p.size) ? p.size : 0,
      };
    }
    return null;
  }).filter(Boolean) : [];

  const totalBytes = photos.reduce((sum, p) => sum + Math.floor((p.dataUrl?.split(",")[1]?.length || 0) * 0.75), 0);
  const safePhotos = totalBytes <= MAX_TOTAL_PHOTO_BYTES * 1.2 ? photos : [];

  const questions = Array.isArray(g.questions) ? g.questions.slice(0, MAX_QUESTIONS).map((q, i) => {
    const prompt = cleanString(q?.prompt, 200);
    if (!prompt) return null;
    const type = ["text", "yesno", "choice"].includes(q?.type) ? q.type : "text";
    const choices = type === "choice" && Array.isArray(q?.choices)
      ? q.choices.map((c) => cleanString(c, 80)).filter(Boolean).slice(0, 6)
      : [];
    if (type === "choice" && choices.length < 2) return null;
    return { id: cleanString(q.id, 60) || `q${i}`, type, prompt, choices };
  }).filter(Boolean) : [];

  return {
    v: SCHEMA_VERSION,
    id: cleanString(g.id, 64) || "",
    category,
    design,
    cardDesign,
    chapters,
    recipientName,
    senderName,
    senderWhatsApp,
    message,
    photos: safePhotos,
    questions,
    createdAt: cleanString(g.createdAt, 40) || new Date().toISOString(),
  };
}

export function encodeGift(gift) {
  const normalized = normalizeGift(gift);
  const payload = {
    v: normalized.v,
    i: normalized.id,
    c: normalized.category,
    d: normalized.design,
    k: normalized.cardDesign,
    h: normalized.chapters,
    r: normalized.recipientName,
    s: normalized.senderName,
    w: normalized.senderWhatsApp,
    m: normalized.message,
    p: normalized.photos.map((p) => ({ d: p.dataUrl, n: p.name })),
    q: normalized.questions.map((q) => ({ t: q.type, p: q.prompt, o: q.choices })),
    a: normalized.createdAt,
  };
  return LZString.compressToEncodedURIComponent(JSON.stringify(payload));
}

export function decodeGift(encoded) {
  if (!encoded || typeof encoded !== "string") throw new Error("Missing gift data");
  if (encoded.length > 220000) throw new Error("Gift data too large");
  const json = LZString.decompressFromEncodedURIComponent(encoded);
  if (!json) throw new Error("Could not decode gift data");
  let payload;
  try {
    payload = JSON.parse(json);
  } catch {
    throw new Error("Gift data is corrupted");
  }
  if (!payload || typeof payload !== "object" || payload.v !== SCHEMA_VERSION) {
    throw new Error("Unsupported gift version");
  }
  const gift = normalizeGift({
    v: payload.v,
    id: payload.i,
    category: payload.c,
    design: payload.d,
    cardDesign: payload.k,
    chapters: payload.h,
    recipientName: payload.r,
    senderName: payload.s,
    senderWhatsApp: payload.w,
    message: payload.m,
    photos: Array.isArray(payload.p) ? payload.p.map((p, i) => ({ id: `p${i}`, dataUrl: p?.d, name: p?.n || "" })) : [],
    questions: Array.isArray(payload.q) ? payload.q.map((q, i) => ({ id: `q${i}`, type: q?.t, prompt: q?.p, choices: q?.o || [] })) : [],
    createdAt: payload.a,
  });

  if (!gift.recipientName || !gift.senderName || !gift.message) {
    throw new Error("Gift is missing required fields");
  }
  return gift;
}

export function buildGiftUrl(gift, origin) {
  const encoded = encodeGift(gift);
  const base = (origin || window.location.origin) + (import.meta.env.BASE_URL || "/");
  const url = `${base}gift/${encodeURIComponent(gift.id || "g")}?d=${encoded}`;
  return { url, encoded, length: url.length };
}

export function estimateGiftUrlLength(gift) {
  try {
    const { length } = buildGiftUrl(gift, "https://example.com");
    return length;
  } catch {
    return Infinity;
  }
}
