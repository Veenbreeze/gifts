export const CATEGORIES = [
  { id: "christmas", icon: "🎄", accent: "#1f6f4a" },
  { id: "newyear", icon: "🎆", accent: "#d4a017" },
  { id: "love", icon: "💖", accent: "#e05a7a" },
  { id: "birthday", icon: "🎂", accent: "#f08a24" },
  { id: "friendship", icon: "🤝", accent: "#3b9ad9" },
  { id: "appreciation", icon: "🌟", accent: "#7a5af5" },
  { id: "thankyou", icon: "🙏", accent: "#2a9d8f" },
  { id: "congratulations", icon: "🎉", accent: "#e76f51" },
  { id: "custom", icon: "🎁", accent: "#1E5FFF" },
];

export const QUESTION_TYPES = ["text", "yesno", "choice"];
export const MAX_QUESTIONS = 10;

// URL payload mode (used only when Supabase is not configured)
export const MAX_PHOTOS = 5;
export const MAX_PHOTO_BYTES = 1024 * 1024;
export const MAX_TOTAL_PHOTO_BYTES = 3 * 1024 * 1024;
export const MAX_LINK_CHARS_WARN = 6000;
export const MAX_LINK_CHARS_HARD = 12000;

// Supabase storage mode
export const MAX_UPLOAD_FILES = 12;
export const MAX_UPLOAD_FILE_BYTES = 15 * 1024 * 1024;
export const MAX_UPLOAD_TOTAL_BYTES = 60 * 1024 * 1024;
export const ALLOWED_UPLOAD_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
  "application/pdf",
];
export const ALLOWED_IMAGE_TYPES = ALLOWED_UPLOAD_TYPES.filter((t) => t.startsWith("image/"));

function numEnv(name, fallback) {
  const raw = import.meta.env?.[name];
  const value = Number(raw);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

export const STORAGE_LIMITS = {
  maxFiles: numEnv("VITE_SUPABASE_MAX_FILES", MAX_UPLOAD_FILES),
  maxFileBytes: numEnv("VITE_SUPABASE_MAX_FILE_BYTES", MAX_UPLOAD_FILE_BYTES),
  maxTotalBytes: numEnv("VITE_SUPABASE_MAX_TOTAL_BYTES", MAX_UPLOAD_TOTAL_BYTES),
  allowedTypes: ALLOWED_UPLOAD_TYPES,
};

export function makeId(prefix = "q") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function makeGiftId() {
  const bytes = new Uint8Array(18);
  if (globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export const defaultGift = () => ({
  v: 1,
  id: makeGiftId(),
  category: "love",
  design: "premium",
  cardDesign: "classic-ornament",
  chapters: ["welcome", "questions", "message", "gallery", "surprise", "closing"],
  recipientName: "",
  senderName: "",
  senderWhatsApp: "",
  message: "",
  photos: [], // { id, name, type, size, storagePath?, dataUrl?, url? }
  questions: [], // { id, type, prompt, choices: [] }
  createdAt: new Date().toISOString(),
});
