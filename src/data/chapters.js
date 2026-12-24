export const CHAPTERS = [
  { id: "welcome", titleKey: "book.chapter.welcome", icon: "✦", optional: true },
  { id: "questions", titleKey: "book.chapter.questions", icon: "?", optional: true },
  { id: "message", titleKey: "book.chapter.message", icon: "❧", optional: true },
  { id: "gallery", titleKey: "book.chapter.gallery", icon: "❖", optional: true },
  { id: "surprise", titleKey: "book.chapter.surprise", icon: "✧", optional: true },
  { id: "closing", titleKey: "book.chapter.closing", icon: "♡", optional: false },
];

export const DEFAULT_CHAPTERS = CHAPTERS.map((c) => c.id);
export const CHAPTER_IDS = new Set(CHAPTERS.map((c) => c.id));

export function normalizeChapters(input) {
  if (!Array.isArray(input)) return [...DEFAULT_CHAPTERS];
  const seen = new Set();
  const out = [];
  for (const raw of input) {
    const id = typeof raw === "string" ? raw : raw?.id;
    if (CHAPTER_IDS.has(id) && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  if (!seen.has("closing")) out.push("closing");
  return out.length ? out : [...DEFAULT_CHAPTERS];
}

export function chapterMeta(id) {
  return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
}
