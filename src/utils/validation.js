export function sanitizeText(value, maxLen = 2000) {
  if (typeof value !== "string") return "";
  // Strip control chars except newlines/tabs, trim, limit length
  let s = Array.from(value).filter((char) => {
    const code = char.codePointAt(0);
    return !(code <= 8 || code === 11 || code === 12 || (code >= 14 && code <= 31) || code === 127);
  }).join("");
  s = s.trim();
  if (s.length > maxLen) s = s.slice(0, maxLen);
  return s;
}

export function isNonEmpty(value) {
  return sanitizeText(value).length > 0;
}

export function normalizeWhatsAppNumber(raw) {
  if (!raw) return "";
  // keep leading +? no, we strip all non-digits then ensure country code form
  let digits = String(raw).replace(/[^\d]/g, "");
  // remove leading zeros (common local format) only if user didn't include country code marker; we can't guess country, so just strip non-digits
  return digits;
}

export function isValidWhatsAppNumber(raw) {
  const digits = normalizeWhatsAppNumber(raw);
  // E.164 allows up to 15 digits; require at least 8 for practical use and a plausible country code (not starting with 0)
  return /^[1-9]\d{7,14}$/.test(digits);
}

export function validateDetails({ recipientName, senderName, senderWhatsApp }, t) {
  const errors = {};
  const r = sanitizeText(recipientName, 60);
  const s = sanitizeText(senderName, 60);
  if (r.length < 2) errors.recipientName = t("errors.nameShort");
  if (s.length < 2) errors.senderName = t("errors.nameShort");
  const wa = sanitizeText(senderWhatsApp, 30);
  if (wa && !isValidWhatsAppNumber(wa)) errors.senderWhatsApp = t("errors.whatsappInvalid");
  return { valid: Object.keys(errors).length === 0, errors, values: { recipientName: r, senderName: s, senderWhatsApp: wa } };
}

export function validateMessage(message, t) {
  const m = sanitizeText(message, 4000);
  if (m.length < 10) return { valid: false, error: t("errors.messageShort"), value: m };
  return { valid: true, error: null, value: m };
}

export function validateQuestions(questions, t, max = 10) {
  const cleaned = [];
  if (!Array.isArray(questions)) return { valid: true, error: null, value: [] };
  if (questions.length > max) return { valid: false, error: t("errors.tooManyQuestions", { max }), value: questions };
  for (const q of questions) {
    const prompt = sanitizeText(q?.prompt || "", 200);
    if (!prompt) return { valid: false, error: t("errors.questionEmpty"), value: questions };
    const type = ["text", "yesno", "choice"].includes(q?.type) ? q.type : "text";
    let choices = Array.isArray(q?.choices) ? q.choices.map((c) => sanitizeText(c, 80)).filter(Boolean) : [];
    if (type === "choice" && choices.length < 2) return { valid: false, error: t("errors.choiceMin"), value: questions };
    if (type !== "choice") choices = [];
    cleaned.push({ id: String(q.id || ""), type, prompt, choices });
  }
  return { valid: true, error: null, value: cleaned };
}

export function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function escapeForWhatsAppText(text) {
  // WhatsApp uses URL-encoded text; we just return the plain string and let encodeURIComponent handle it at the call site.
  return String(text || "");
}
