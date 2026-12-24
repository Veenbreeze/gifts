import { normalizeChapters } from "./chapters.js";

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function splitMessage(message, maxChars = 760) {
  const text = String(message || "").trim();
  if (!text) return [];
  const paragraphs = text.split(/\n{2,}/);
  const pages = [];
  let current = [];
  let count = 0;
  for (const p of paragraphs) {
    if (count + p.length > maxChars && current.length) {
      pages.push(current.join("\n\n"));
      current = [];
      count = 0;
    }
    if (p.length > maxChars) {
      const sentences = p.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [p];
      let buf = "";
      for (const s of sentences) {
        if (buf.length + s.length > maxChars && buf.trim()) {
          pages.push(buf.trim());
          buf = "";
        }
        buf += s;
      }
      if (buf.trim()) { current.push(buf.trim()); count += buf.trim().length; }
    } else {
      current.push(p);
      count += p.length + 2;
    }
  }
  if (current.length) pages.push(current.join("\n\n"));
  return pages.length ? pages : [text];
}

export function paginateBook(gift) {
  const chapters = normalizeChapters(gift?.chapters);
  const pages = [];
  const questions = Array.isArray(gift?.questions) ? gift.questions : [];
  const photos = Array.isArray(gift?.photos) ? gift.photos : [];
  const messagePages = splitMessage(gift?.message, 760);

  for (const chapter of chapters) {
    let parts = [];
    if (chapter === "welcome") parts = [{}];
    else if (chapter === "questions") parts = questions.length
      ? chunk(questions, 2).map((items, idx) => ({ items, questionStart: idx * 2 }))
      : [{ empty: true }];
    else if (chapter === "message") parts = messagePages.map((text) => ({ text }));
    else if (chapter === "gallery") parts = photos.length
      ? chunk(photos, 2).map((items) => ({ items }))
      : [{ empty: true }];
    else if (chapter === "surprise") parts = [{}];
    else if (chapter === "closing") parts = [{}];

    parts.forEach((content, i) => {
      pages.push({
        id: `${chapter}-${i}`,
        chapter,
        chapterStart: i === 0,
        chapterIndex: chapters.indexOf(chapter),
        partIndex: i,
        partCount: parts.length,
        ...content,
      });
    });
  }

  // Add a decorative endpaper when there is an odd number of pages so desktop spreads are balanced.
  if (pages.length % 2 === 1) {
    pages.push({
      id: "endpaper",
      chapter: "endpaper",
      chapterStart: false,
      chapterIndex: chapters.length,
      partIndex: 0,
      partCount: 1,
      endpaper: true,
    });
  }
  return pages;
}

export function buildSpreads(pages) {
  const spreads = [];
  for (let i = 0; i < pages.length; i += 2) {
    spreads.push({ left: pages[i], right: pages[i + 1] || null });
  }
  return spreads;
}
