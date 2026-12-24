import { STORAGE_LIMITS } from "../data/constants.js";

const EXT_BY_MIME = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "application/pdf": "pdf",
};

function toHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function detectMimeFromBytes(buffer) {
  const b = new Uint8Array(buffer);
  if (b.length < 12) return "";
  const hex = toHex(b.slice(0, 12));
  const ascii = String.fromCharCode(...b.slice(0, 12));
  if (hex.startsWith("ffd8ff")) return "image/jpeg";
  if (hex.startsWith("89504e470d0a1a0a")) return "image/png";
  if (ascii.slice(0, 4) === "RIFF" && ascii.slice(8, 12) === "WEBP") return "image/webp";
  if (ascii.slice(0, 3) === "GIF") return "image/gif";
  if (ascii.slice(4, 8) === "ftyp" && /^(avif|avis|mif1|msf1)/.test(ascii.slice(8, 12))) return "image/avif";
  if (ascii.slice(0, 5) === "%PDF-") return "application/pdf";
  return "";
}

export function extensionForMime(mime) {
  return EXT_BY_MIME[mime] || "bin";
}

export async function validateUploadFile(file) {
  if (!file || typeof file.size !== "number") return "invalid_file";
  if (file.size === 0) return "empty_file";
  if (file.size > STORAGE_LIMITS.maxFileBytes) return "file_too_large";
  const declared = (file.type || "").toLowerCase();
  if (!STORAGE_LIMITS.allowedTypes.includes(declared)) return "unsupported_type";
  try {
    const header = await file.slice(0, 16).arrayBuffer();
    const sniffed = detectMimeFromBytes(header);
    if (!sniffed || sniffed !== declared) return "mime_mismatch";
  } catch {
    return "unreadable_file";
  }
  return null;
}
