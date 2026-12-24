import { useRef, useState } from "react";
import { toBlob } from "html-to-image";
import { Link } from "react-router-dom";
import { supabase, isSupabaseConfigured } from "../../lib/supabase.js";
import { useI18n } from "../../i18n/I18nContext.jsx";
import { buildWhatsAppUrl } from "../../utils/share.js";
import GiftCard from "../GiftCard.jsx";

const waitForImages = async (root) => {
  await Promise.all(Array.from(root.querySelectorAll("img")).map(async (img) => {
    if (!img.complete) await new Promise((resolve) => {
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", resolve, { once: true });
    });
    if (img.complete && img.naturalWidth === 0) throw new Error("image_unavailable");
  }));
};

const blobToDataUrl = (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(new Error("preview_failed"));
  reader.readAsDataURL(blob);
});

const saveBlob = (blob) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "victor-tech-gift.png";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

export default function RecipientActions({ gift }) {
  const { t, lang } = useI18n();
  const cardRef = useRef(null);
  const [png, setPng] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [showWhatsAppFallback, setShowWhatsAppFallback] = useState(false);
  const [showReferral, setShowReferral] = useState(true);
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [sendState, setSendState] = useState("");
  const [sending, setSending] = useState(false);

  const exportImage = async () => {
    setError("");
    setShowWhatsAppFallback(false);
    setBusy(true);
    try {
      await document.fonts?.ready;
      const node = cardRef.current;
      if (!node) throw new Error("card_missing");
      await waitForImages(node);
      const blob = await toBlob(node, {
        pixelRatio: 2,
        backgroundColor: "#fffaf1",
        filter: (element) => !element.classList?.contains("gc-fx-wrap") || element.classList.contains("gc-fx-static"),
      });
      if (!blob || blob.size < 1000) throw new Error("export_empty");
      setPreviewUrl(await blobToDataUrl(blob));
      setPng(blob);
      return blob;
    } catch (e) {
      console.error("Gift image export failed", e);
      setError(t("recipient.imageError"));
      return null;
    } finally { setBusy(false); }
  };

  const shareImage = async () => {
    const blob = png || await exportImage();
    if (!blob) return;
    try {
      const file = typeof File === "undefined" ? null : new File([blob], "victor-tech-gift.png", { type: "image/png" });
      if (file && navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({ files: [file], title: t("recipient.shareTitle") });
      } else {
        saveBlob(blob);
        setError(t("recipient.downloadFallback"));
        setShowWhatsAppFallback(true);
      }
    } catch (e) {
      if (e?.name !== "AbortError") {
        saveBlob(blob);
        setError(t("recipient.shareFallback"));
        setShowWhatsAppFallback(true);
      }
    }
  };

  const download = async () => {
    const blob = png || await exportImage();
    if (!blob) return;
    saveBlob(blob);
  };

  const clearPreview = () => {
    setPreviewUrl("");
    setPng(null);
  };

  const shareLink = async () => {
    const message = `${t("recipient.linkMessage")} ${window.location.href}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: t("recipient.shareTitle"), text: t("recipient.linkMessage"), url: window.location.href });
        return;
      } catch (e) {
        if (e?.name === "AbortError") return;
      }
    }
    window.open(buildWhatsAppUrl("", message), "_blank", "noopener,noreferrer");
  };

  const submitThanks = async (event) => {
    event.preventDefault();
    setSendState("");
    if (!consent) {
      setSendState("declined");
      return;
    }
    const digits = phone.trim().replace(/[^\d]/g, "").replace(/^00/, "");
    const localTanzania = digits.startsWith("2550") ? `255${digits.slice(4)}` : digits.startsWith("0") && digits.length <= 11 ? `255${digits.slice(1)}` : digits;
    const normalized = localTanzania;
    if (!/^[1-9]\d{7,14}$/.test(normalized)) {
      setSendState("invalid");
      return;
    }
    setSending(true);
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error: invokeError } = await supabase.functions.invoke("send-thankyou", {
          body: { phone: `+${normalized}`, language: lang, consent: true },
        });
        if (!invokeError && data?.status === "sent") setSendState("sent");
        else if (data?.status === "duplicate") setSendState("duplicate");
        else if (data?.status === "rate_limited") setSendState("rate_limited");
        else setSendState("fallback");
      } catch { setSendState("fallback"); }
    } else {
      setSendState("fallback");
    }
    setSending(false);
  };

  return (
    <section className="recipient-actions" aria-labelledby="recipient-actions-title">
      <div className="recipient-actions-copy">
        <p className="recipient-actions-kicker">{t("recipient.afterword")}</p>
        <h2 id="recipient-actions-title">{t("recipient.shareHeading")}</h2>
        <p>{t("recipient.shareDescription")}</p>
      </div>
      <div className="recipient-action-buttons">
        <button type="button" className="btn btn-primary" onClick={() => { setError(""); clearPreview(); exportImage(); }} disabled={busy}>
          {busy ? t("recipient.generating") : t("recipient.shareImage")}
        </button>
        <button type="button" className="btn btn-secondary" onClick={shareLink}>{t("recipient.shareLink")}</button>
      </div>
      {error && <p className="recipient-status recipient-error" role="alert">{error} <button type="button" onClick={exportImage}>{t("recipient.retry")}</button>{showWhatsAppFallback && <a href={buildWhatsAppUrl("", `${t("recipient.imageWhatsAppText")} ${window.location.href}`)} target="_blank" rel="noreferrer">{t("recipient.openWhatsApp")}</a>}</p>}
      {png && <div className="recipient-preview" aria-label={t("recipient.previewLabel")}>
        <img src={previewUrl} alt={t("recipient.previewLabel")} />
        <div className="recipient-action-buttons">
          <button type="button" className="btn btn-primary" onClick={shareImage}>{t("recipient.shareImage")}</button>
          <button type="button" className="btn btn-secondary" onClick={download}>{t("recipient.downloadImage")}</button>
          <button type="button" className="btn btn-secondary" onClick={shareLink}>{t("recipient.shareLink")}</button>
        </div>
      </div>}

      {showReferral && <div className="recipient-referral">
        <span className="recipient-referral-mark" aria-hidden="true">✦</span>
        <h3>{t("recipient.inviteTitle")}</h3>
        <p>{t("recipient.inviteText")}</p>
        <div className="recipient-action-buttons">
          <Link to="/create" className="btn btn-primary">{t("recipient.createOwn")}</Link>
          <button type="button" className="btn btn-secondary" onClick={() => setShowReferral(false)}>{t("recipient.maybeLater")}</button>
        </div>
      </div>}

      <form id="recipient-thanks" className="recipient-thanks" onSubmit={submitThanks}>
        <h3>{t("recipient.thanksTitle")}</h3>
        <label htmlFor="recipient-phone">{t("recipient.phoneLabel")}</label>
        <input id="recipient-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+255 7xx xxx xxx" />
        <label className="recipient-consent">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>{t("recipient.consent")}</span>
        </label>
        <div className="recipient-action-buttons recipient-thanks-buttons">
          <button type="submit" className="btn btn-primary" disabled={sending}>{sending ? t("recipient.sending") : t("recipient.submitThanks")}</button>
          <button type="button" className="btn btn-secondary" onClick={() => { setConsent(false); setSendState("declined"); }}>{t("recipient.declineThanks")}</button>
        </div>
        {sendState && <p className="recipient-status" role="status">
          {sendState === "sent" ? t("recipient.sent") : sendState === "duplicate" ? t("recipient.duplicate") : sendState === "rate_limited" ? t("recipient.rateLimited") : sendState === "invalid" ? t("recipient.invalidPhone") : sendState === "declined" ? t("recipient.declined") : sendState === "onsite" ? t("recipient.onsite") : t("recipient.fallback")}
          {sendState === "fallback" && <a href={buildWhatsAppUrl("255616527246", `${t("recipient.thanksMessage")} — Victor Tech`)} target="_blank" rel="noreferrer">{t("recipient.contactVictor")}</a>}
          {(sendState === "duplicate" || sendState === "rate_limited") && <a href="https://wa.me/255616527246" target="_blank" rel="noreferrer">{t("recipient.contactVictor")}</a>}
        </p>}
      </form>

      <div className="recipient-export-stage" aria-hidden="true">
        <GiftCard gift={gift} animated={false} exporting onDownloadRef={(node) => { cardRef.current = node; }} />
      </div>
    </section>
  );
}
