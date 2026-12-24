export function buildWhatsAppUrl(phoneDigits, text) {
  const digits = String(phoneDigits || "").replace(/[^\d]/g, "");
  const encoded = encodeURIComponent(String(text || ""));
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildAnswersMessage({ gift, answers, t }) {
  const lines = [];
  lines.push(`🎁 ${t("brand.product")} / Victor Tech`);
  lines.push("");
  lines.push(`${t("gift.to")}: ${gift.recipientName}`);
  lines.push(`${t("gift.from")}: ${gift.senderName}`);
  if (gift.category) lines.push(`${t("step.category.title")}: ${gift.category}`);
  lines.push("");
  lines.push(`--- ${t("gift.questionsTitle")} ---`);
  const qs = Array.isArray(gift.questions) ? gift.questions : [];
  if (qs.length === 0) {
    lines.push(t("gift.noQuestions"));
  } else {
    qs.forEach((q, i) => {
      const a = answers?.[q.id];
      let answerText = "";
      if (q.type === "yesno") {
        if (a === "yes") answerText = t("gift.yes");
        else if (a === "no") answerText = t("gift.no");
        else answerText = "-";
      } else {
        answerText = (typeof a === "string" && a.trim()) ? a.trim() : "-";
      }
      lines.push(`${i + 1}. ${q.prompt}`);
      lines.push(`   → ${answerText}`);
    });
  }
  lines.push("");
  lines.push(t("brand.vision"));
  return lines.join("\n");
}

export async function copyToClipboard(text) {
  const value = String(text || "");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(value);
    return true;
  }
  // fallback
  const ta = document.createElement("textarea");
  ta.value = value;
  ta.style.position = "fixed";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    return true;
  } finally {
    document.body.removeChild(ta);
  }
}
