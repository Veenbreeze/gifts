import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import {
  CATEGORIES, MAX_PHOTOS, MAX_QUESTIONS, MAX_PHOTO_BYTES, MAX_TOTAL_PHOTO_BYTES,
  MAX_LINK_CHARS_WARN, MAX_LINK_CHARS_HARD, STORAGE_LIMITS, ALLOWED_UPLOAD_TYPES,
  makeId, defaultGift,
} from "../data/constants.js";
import { getCardDesigns, getDefaultCardDesign } from "../data/cardDesigns.js";
import { CHAPTERS, normalizeChapters } from "../data/chapters.js";
import { getBookTheme } from "../data/bookThemes.js";
import { sanitizeText, validateDetails, validateMessage, validateQuestions, formatBytes, normalizeWhatsAppNumber } from "../utils/validation.js";
import { estimateGiftUrlLength } from "../utils/giftEncoding.js";
import { compressImageFile } from "../utils/image.js";
import { validateUploadFile } from "../utils/fileValidation.js";
import { publishGift, getStorageMode } from "../services/giftStore.js";
import { copyToClipboard } from "../utils/share.js";
import { BookCover } from "../components/book/BookCover.jsx";
import "./CreatePage.css";

const STEPS = ["category", "design", "card", "details", "message", "photos", "questions", "chapters", "preview", "share"];

export default function CreatePage() {
  const { t } = useI18n();
  const { setTheme } = useTheme();
  const [searchParams] = useSearchParams();
  const storageMode = getStorageMode();
  const maxFiles = storageMode === "supabase" ? STORAGE_LIMITS.maxFiles : MAX_PHOTOS;
  const [step, setStep] = useState(0);
  const [gift, setGift] = useState(() => {
    const g = defaultGift();
    const cat = searchParams.get("category");
    const des = searchParams.get("design");
    const card = searchParams.get("card");
    if (cat && CATEGORIES.some((c) => c.id === cat)) g.category = cat;
    if (des && ["premium", "playful", "minimal"].includes(des)) g.design = des;
    g.cardDesign = getCardDesigns(g.category).some((d) => d.id === card)
      ? card
      : getDefaultCardDesign(g.category);
    return g;
  });
  const [errors, setErrors] = useState({});
  const [shareUrl, setShareUrl] = useState("");
  const [shareLength, setShareLength] = useState(0);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(null);
  const [photoError, setPhotoError] = useState("");
  const topRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => { if (gift.design) setTheme(gift.design); }, [gift.design, setTheme]);

  useEffect(() => {
    if (topRef.current) topRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const update = (patch) => setGift((g) => ({ ...g, ...patch }));

  const total = STEPS.length;
  const stepId = STEPS[step];

  const goNext = () => {
    const e = validateStep(stepId, gift, t, maxFiles, storageMode);
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    if (stepId === "preview") {
      generateGift();
      return;
    }
    setStep((s) => Math.min(s + 1, total - 1));
  };
  const goBack = () => { if (busy) return; setErrors({}); setStep((s) => Math.max(s - 1, 0)); };
  const goTo = (i) => { if (busy || i > step) return; setErrors({}); setStep(i); };

  async function generateGift() {
    if (busy) return;
    setBusy(true);
    setProgress({ phase: "start", progress: 0 });
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const normalized = {
        ...gift,
        recipientName: sanitizeText(gift.recipientName, 60),
        senderName: sanitizeText(gift.senderName, 60),
        senderWhatsApp: normalizeWhatsAppNumber(gift.senderWhatsApp),
        message: sanitizeText(gift.message, 4000),
        chapters: normalizeChapters(gift.chapters),
        questions: (gift.questions || []).map((q) => ({
          ...q,
          prompt: sanitizeText(q.prompt, 200),
          choices: (q.choices || []).map((c) => sanitizeText(c, 80)).filter(Boolean),
        })).filter((q) => q.prompt),
      };
      const result = await publishGift(normalized, {
        signal: controller.signal,
        onProgress: (p) => setProgress(p),
      });
      setShareUrl(result.url);
      setShareLength(result.url.length);
      setGift(normalized);
      setStep(STEPS.indexOf("share"));
    } catch (e) {
      console.error(e);
      setErrors({ general: localizedPublishError(e?.message, t, STORAGE_LIMITS) });
    } finally {
      abortRef.current = null;
      setProgress(null);
      setBusy(false);
    }
  }

  const shareWhatsApp = () => {
    const text = `🎁 ${t("brand.product")}\n\n${t("gift.to")}: ${gift.recipientName}\n${t("gift.from")}: ${gift.senderName}\n\n${shareUrl}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${t("brand.product")} for ${gift.recipientName}`,
          text: `${t("gift.to")}: ${gift.recipientName}, ${t("gift.from")}: ${gift.senderName}`,
          url: shareUrl,
        });
      } catch { /* user cancelled */ }
    } else {
      await doCopy();
    }
  };

  const doCopy = async () => {
    try {
      await copyToClipboard(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  const estimatedLength = useMemo(() =>
    storageMode === "link" ? estimateGiftUrlLength(gift) : 0, [gift, storageMode]);
  const sizeWarning = storageMode === "supabase" ? "ok"
    : estimatedLength > MAX_LINK_CHARS_HARD ? "hard"
      : estimatedLength > MAX_LINK_CHARS_WARN ? "warn" : "ok";

  const bookTheme = getBookTheme(gift.category, gift.cardDesign);
  const sampleGift = {
    ...gift,
    recipientName: gift.recipientName || t("preview.sampleName"),
    senderName: gift.senderName || t("preview.sampleSender"),
    message: gift.message || t("preview.sampleMessage"),
    photos: [],
  };

  return (
    <div className="create-page">
      <div className="container create-inner" ref={topRef}>
        <div className="create-header">
          <p className="eyebrow">{t("brand.product")}</p>
          <h1 className="section-title">{t("create.title")}</h1>
          <p className="section-subtitle">{t("create.subtitle")}</p>
        </div>

        <div className="wizard">
          <ProgressBar step={step} total={total} labels={STEPS} currentLabel={t(`step.${stepId}.title`)} t={t} goTo={goTo} disabled={busy} />

          <div className="wizard-body">
            <div className="wizard-main card">
              <div className="wizard-step-header">
                <p className="wizard-step-kicker">{t("create.step", { current: step + 1, total })}</p>
                <h2 className="wizard-step-title">{t(`step.${stepId}.title`)}</h2>
                <p className="wizard-step-desc">{t(`step.${stepId}.desc`, {
                  max: stepId === "photos" ? maxFiles : MAX_QUESTIONS,
                  category: t(`cat.${gift.category}`),
                })}</p>
              </div>

              {errors.general && <div className="form-error-banner" role="alert">{errors.general}</div>}

              {busy && progress && (
                <div className="publish-progress" role="status" aria-live="polite">
                  <p className="publish-progress-label">
                    {progress.phase === "upload"
                      ? t("upload.progress", {
                        current: progress.current,
                        total: progress.total,
                        pct: Math.round((progress.fileProgress || 0) * 100),
                      })
                      : t("upload.saving")}
                  </p>
                  <div className="publish-progress-track">
                    <div className="publish-progress-fill" style={{ width: `${Math.round((progress.progress || 0) * 100)}%` }} />
                  </div>
                </div>
              )}

              {stepId === "category" && <CategoryStep gift={gift} update={update} t={t} />}
              {stepId === "design" && <DesignStep gift={gift} update={update} t={t} />}
              {stepId === "card" && <CardDesignStep giftRaw={gift} update={update} t={t} />}
              {stepId === "details" && <DetailsStep gift={gift} update={update} errors={errors} t={t} />}
              {stepId === "message" && <MessageStep gift={gift} update={update} errors={errors} t={t} />}
              {stepId === "photos" && (
                <PhotosStep
                  gift={gift}
                  update={update}
                  t={t}
                  photoError={photoError}
                  setPhotoError={setPhotoError}
                  storageMode={storageMode}
                  maxFiles={maxFiles}
                />
              )}
              {stepId === "questions" && <QuestionsStep gift={gift} update={update} errors={errors} t={t} />}
              {stepId === "chapters" && <ChaptersStep gift={gift} update={update} t={t} />}
              {stepId === "preview" && (
                <PreviewStep
                  gift={sampleGift}
                  t={t}
                  estimatedLength={estimatedLength}
                  sizeWarning={sizeWarning}
                  storageMode={storageMode}
                  theme={bookTheme}
                />
              )}
              {stepId === "share" && (
                <ShareStep
                  shareUrl={shareUrl}
                  shareLength={shareLength}
                  t={t}
                  copied={copied}
                  doCopy={doCopy}
                  shareWhatsApp={shareWhatsApp}
                  nativeShare={nativeShare}
                  storageMode={storageMode}
                  onNew={() => { setGift(defaultGift()); setShareUrl(""); setShareLength(0); setErrors({}); setStep(0); }}
                />
              )}

              {stepId !== "share" && (
                <div className="wizard-actions">
                  <button type="button" className="btn btn-secondary" onClick={goBack} disabled={step === 0 || busy}>
                    {t("create.back")}
                  </button>
                  <button type="button" className="btn btn-primary" onClick={goNext} disabled={busy}>
                    {busy ? t("create.generating") : stepId === "preview" ? t("create.generate") : t("create.next")}
                  </button>
                </div>
              )}
            </div>

            <div className="wizard-side">
              <div className="wizard-side-card card">
                <div className="wizard-side-head">
                  <span className="wizard-side-title">{t("preview.live")}</span>
                  <span className="pill">{t(`cardDesign.${gift.cardDesign}.name`)}</span>
                </div>
                <div className="wizard-side-preview">
                  <BookCover gift={sampleGift} theme={bookTheme} t={t} compact animated={false} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function localizedPublishError(code, t, limits) {
  switch (code) {
    case "link_too_large": return t("share.sizeTooBig");
    case "upload_aborted": return t("upload.interrupted");
    case "too_many_files": return t("upload.tooManyFiles", { max: limits.maxFiles });
    case "total_too_large": return t("upload.totalTooLarge");
    case "file_too_large": return t("upload.fileTooLarge", { max: Math.round(limits.maxFileBytes / 1048576) });
    case "unsupported_type":
    case "mime_mismatch": return t("upload.unsupportedType");
    default: return t("upload.failed");
  }
}

function validateStep(stepId, gift, t, maxFiles, storageMode) {
  const e = {};
  if (stepId === "details") {
    const r = validateDetails(gift, t);
    return r.errors;
  }
  if (stepId === "message") {
    const r = validateMessage(gift.message, t);
    if (!r.valid) e.message = r.error;
  }
  if (stepId === "questions") {
    const r = validateQuestions(gift.questions, t, MAX_QUESTIONS);
    if (!r.valid) e.questions = r.error;
  }
  if (stepId === "photos") {
    const photos = gift.photos || [];
    if (photos.length > maxFiles) e.photos = t("upload.tooManyFiles", { max: maxFiles });
    if (storageMode === "link") {
      const total = photos.reduce((s, p) => s + Math.floor(((p.dataUrl?.split(",")[1]?.length || 0) * 0.75)), 0);
      if (total > MAX_TOTAL_PHOTO_BYTES * 1.2) e.photos = t("photos.totalLimit");
    }
  }
  if (stepId === "preview") {
    const rd = validateDetails(gift, t);
    if (!rd.valid) { Object.assign(e, rd.errors); e.general = t("errors.required"); }
    const rm = validateMessage(gift.message, t);
    if (!rm.valid) { e.message = rm.error; e.general = e.general || rm.error; }
    const rq = validateQuestions(gift.questions, t, MAX_QUESTIONS);
    if (!rq.valid) { e.questions = rq.error; e.general = e.general || rq.error; }
    if (storageMode === "link") {
      const est = estimateGiftUrlLength(gift);
      if (est > MAX_LINK_CHARS_HARD) e.general = t("share.sizeTooBig");
    }
  }
  return e;
}

function ProgressBar({ step, total, labels, currentLabel, t, goTo, disabled }) {
  const pct = ((step + 1) / total) * 100;
  return (
    <div className="progress">
      <div className="progress-meta">
        <span className="progress-step">{t("create.step", { current: step + 1, total })}</span>
        <span className="progress-label">{currentLabel}</span>
      </div>
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${pct}%` }}></div>
      </div>
      <div className="progress-dots" aria-label="Steps">
        {labels.map((lab, i) => (
          <button
            key={lab}
            type="button"
            className={`progress-dot ${i === step ? "active" : ""} ${i < step ? "done" : ""}`}
            onClick={() => { if (i < step) goTo(i); }}
            disabled={disabled || i > step}
            aria-label={`${lab} ${i + 1}`}
            aria-current={i === step ? "step" : undefined}
          >
            <span>{i + 1}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function CategoryStep({ gift, update, t }) {
  return (
    <div className="category-grid">
      {CATEGORIES.map((c) => (
        <button
          type="button"
          key={c.id}
          className={`category-pick ${gift.category === c.id ? "selected" : ""}`}
          onClick={() => update({ category: c.id, cardDesign: getDefaultCardDesign(c.id) })}
          aria-pressed={gift.category === c.id}
        >
          <span className="category-pick-icon">{c.icon}</span>
          <span className="category-pick-name">{t(`cat.${c.id}`)}</span>
        </button>
      ))}
    </div>
  );
}

function DesignStep({ gift, update, t }) {
  const designs = [
    { id: "premium", icon: "✨" },
    { id: "playful", icon: "🎈" },
    { id: "minimal", icon: "🤍" },
  ];
  return (
    <div className="design-pick-grid">
      {designs.map((d) => (
        <button
          type="button"
          key={d.id}
          className={`design-pick ${gift.design === d.id ? "selected" : ""} design-pick-${d.id}`}
          onClick={() => update({ design: d.id })}
          aria-pressed={gift.design === d.id}
        >
          <div className="design-pick-preview">
            <span className="design-pick-icon">{d.icon}</span>
            <span className="design-pick-name">{t(`design.${d.id}.name`)}</span>
          </div>
          <p className="design-pick-desc">{t(`design.${d.id}.desc`)}</p>
        </button>
      ))}
    </div>
  );
}

function CardDesignStep({ giftRaw, update, t }) {
  const designs = getCardDesigns(giftRaw.category);
  return (
    <div className="card-design-step">
      <p className="card-design-intro">{t("card.collection", { category: t(`cat.${giftRaw.category}`) })}</p>
      <div className="card-design-grid">
        {designs.map((d) => (
          <button
            type="button"
            key={d.id}
            className={`card-design-option ${giftRaw.cardDesign === d.id ? "selected" : ""}`}
            onClick={() => update({ cardDesign: d.id })}
            aria-pressed={giftRaw.cardDesign === d.id}
          >
            <div className="card-design-thumb">
              <BookCover gift={{ ...giftRaw, cardDesign: d.id }} theme={getBookTheme(giftRaw.category, d.id)} t={t} compact animated={false} />
            </div>
            <div className="card-design-meta">
              <span className="card-design-name">{t(`cardDesign.${d.id}.name`)}</span>
              {giftRaw.cardDesign === d.id && <span className="card-design-check" aria-hidden="true">✓</span>}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function DetailsStep({ gift, update, errors, t }) {
  return (
    <div className="form-stack">
      <div className="field">
        <label className="field-label" htmlFor="recipientName">{t("field.recipientName")} *</label>
        <input id="recipientName" className={`input ${errors.recipientName ? "input-error" : ""}`} value={gift.recipientName} onChange={(e) => update({ recipientName: e.target.value })} placeholder={t("field.recipientName.placeholder")} maxLength={60} autoComplete="off" />
        {errors.recipientName && <p className="field-error">{errors.recipientName}</p>}
      </div>
      <div className="field">
        <label className="field-label" htmlFor="senderName">{t("field.senderName")} *</label>
        <input id="senderName" className={`input ${errors.senderName ? "input-error" : ""}`} value={gift.senderName} onChange={(e) => update({ senderName: e.target.value })} placeholder={t("field.senderName.placeholder")} maxLength={60} autoComplete="off" />
        {errors.senderName && <p className="field-error">{errors.senderName}</p>}
      </div>
      <div className="field">
        <label className="field-label" htmlFor="senderWhatsApp">{t("field.whatsapp")}</label>
        <input id="senderWhatsApp" className={`input ${errors.senderWhatsApp ? "input-error" : ""}`} value={gift.senderWhatsApp} onChange={(e) => update({ senderWhatsApp: e.target.value })} placeholder={t("field.whatsapp.placeholder")} maxLength={30} inputMode="tel" autoComplete="tel" />
        <p className="field-hint">{t("field.whatsapp.hint")}</p>
        {errors.senderWhatsApp && <p className="field-error">{errors.senderWhatsApp}</p>}
      </div>
    </div>
  );
}

function MessageStep({ gift, update, errors, t }) {
  const count = (gift.message || "").length;
  return (
    <div className="form-stack">
      <div className="field">
        <label className="field-label" htmlFor="message">{t("field.message")} *</label>
        <textarea id="message" className={`textarea message-textarea ${errors.message ? "input-error" : ""}`} value={gift.message} onChange={(e) => update({ message: e.target.value })} placeholder={t("field.message.placeholder")} maxLength={4000} rows={8} />
        <div className="field-meta">
          <p className="field-hint">{t("field.message.hint")}</p>
          <span className="char-count">{count}/4000</span>
        </div>
        {errors.message && <p className="field-error">{errors.message}</p>}
      </div>
    </div>
  );
}

function PhotosStep({ gift, update, t, photoError, setPhotoError, storageMode, maxFiles }) {
  const [processing, setProcessing] = useState(false);
  const [optimize, setOptimize] = useState(true);
  const [compressionActive, setCompressionActive] = useState(false);
  const inputRef = useRef(null);
  const isCloud = storageMode === "supabase";

  const totalBytes = (gift.photos || []).reduce((s, p) => s + (p.size || Math.floor(((p.dataUrl?.split(",")[1]?.length || 0) * 0.75))), 0);
  const remaining = maxFiles - (gift.photos || []).length;
  const accept = isCloud ? ALLOWED_UPLOAD_TYPES.join(",") : "image/jpeg,image/png,image/webp";

  const onFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    setPhotoError("");
    setProcessing(true);
    const next = [...(gift.photos || [])];
    let runningTotal = totalBytes;
    const maxBytes = isCloud ? STORAGE_LIMITS.maxFileBytes : MAX_PHOTO_BYTES;
    const maxTotal = isCloud ? STORAGE_LIMITS.maxTotalBytes : MAX_TOTAL_PHOTO_BYTES * 1.2;

    for (const file of files) {
      if (next.length >= maxFiles) {
        setPhotoError(t("upload.tooManyFiles", { max: maxFiles }));
        break;
      }
      const mimeError = await validateUploadFile(file);
      if (mimeError) {
        setPhotoError(t(mimeError === "file_too_large" ? "upload.fileTooLarge" : "upload.unsupportedType", {
          max: Math.round(maxBytes / 1048576),
        }));
        continue;
      }
      if (runningTotal + file.size > maxTotal) {
        setPhotoError(isCloud ? t("upload.totalTooLarge") : t("photos.totalLimit"));
        break;
      }
      try {
        let finalFile = file;
        let previewUrl = "";
        if (file.type.startsWith("image/")) {
          if (optimize && file.size > maxBytes * 0.5) {
            setCompressionActive(true);
            const compressed = await compressImageFile(file, {
              maxDimension: isCloud ? 1800 : 1280,
              maxBytes,
              quality: 0.82,
            });
            if (compressed.bytes > maxBytes) {
              setPhotoError(isCloud ? t("upload.fileTooLarge", { max: Math.round(maxBytes / 1048576) }) : t("photos.tooLarge"));
              continue;
            }
            finalFile = new File([compressed.blob], file.name, { type: compressed.blob.type || file.type });
            previewUrl = compressed.dataUrl;
          } else {
            previewUrl = URL.createObjectURL(file);
          }
        }
        if (runningTotal + finalFile.size > maxTotal) {
          setPhotoError(isCloud ? t("upload.totalTooLarge") : t("photos.totalLimit"));
          break;
        }
        const item = {
          id: makeId("p"),
          name: (file.name || "file").slice(0, 100),
          type: finalFile.type,
          size: finalFile.size,
          previewUrl,
          file: isCloud ? finalFile : undefined,
          dataUrl: !isCloud ? previewUrl : undefined,
        };
        next.push(item);
        runningTotal += finalFile.size;
      } catch (err) {
        console.error(err);
        setPhotoError(err?.message === "too_large"
          ? (isCloud ? t("upload.fileTooLarge", { max: Math.round(maxBytes / 1048576) }) : t("photos.tooLarge"))
          : t("errors.imageRead"));
      }
    }
    setCompressionActive(false);
    update({ photos: next });
    setProcessing(false);
  };

  const removePhoto = (id) => {
    const target = (gift.photos || []).find((p) => p.id === id);
    if (target?.previewUrl?.startsWith("blob:")) URL.revokeObjectURL(target.previewUrl);
    update({ photos: (gift.photos || []).filter((p) => p.id !== id) });
    setPhotoError("");
  };

  return (
    <div className="photos-step">
      <div className="photo-uploader">
        <label className={`photo-drop ${remaining <= 0 ? "disabled" : ""}`}>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            multiple
            onChange={onFiles}
            disabled={remaining <= 0 || processing}
            className="photo-input"
          />
          <span className="photo-drop-icon" aria-hidden="true">+</span>
          <span className="photo-drop-text">
            <strong>{processing ? (compressionActive ? t("photos.processing") : t("upload.saving")) : t("photos.add")}</strong>
            <span>{t("photos.drag")}</span>
            <span>{isCloud
              ? t("photos.limitStorage", {
                max: maxFiles,
                perMb: Math.round(STORAGE_LIMITS.maxFileBytes / 1048576),
                totalMb: Math.round(STORAGE_LIMITS.maxTotalBytes / 1048576),
              })
              : t("photos.limit", { max: maxFiles, perMb: 1 })} {t("photos.remaining", { count: Math.max(0, remaining) })}</span>
          </span>
        </label>
        {isCloud && (
          <label className="photo-optimize-option">
            <input type="checkbox" checked={optimize} onChange={(e) => setOptimize(e.target.checked)} />
            <span>{t("upload.compressionHint")}</span>
          </label>
        )}
        {photoError && <p className="field-error" role="alert">{photoError}</p>}
      </div>

      {(gift.photos || []).length > 0 && (
        <div className="photo-grid">
          {gift.photos.map((p, i) => (
            <div className="photo-item" key={p.id || i}>
              <div className="photo-thumb">
                {p.type?.startsWith("image/") && (p.previewUrl || p.dataUrl)
                  ? <img src={p.previewUrl || p.dataUrl} alt={`Upload ${i + 1}`} />
                  : <span className="photo-file-badge">📄</span>}
              </div>
              <span className="photo-item-name">{p.name}</span>
              <button type="button" className="photo-remove" onClick={() => removePhoto(p.id)} aria-label={t("photos.remove")}>
                {t("photos.remove")}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ChaptersStep({ gift, update, t }) {
  const order = normalizeChapters(gift.chapters);
  const toggle = (id) => {
    const set = new Set(order);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    update({ chapters: normalizeChapters([...set]) });
  };
  const move = (id, dir) => {
    const idx = order.indexOf(id);
    const nextIdx = idx + dir;
    if (idx < 0 || nextIdx < 0 || nextIdx >= order.length) return;
    const copy = [...order];
    const [item] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, item);
    update({ chapters: normalizeChapters(copy) });
  };

  return (
    <div className="chapters-step">
      <p className="chapters-order-label">{t("chapters.order")}</p>
      <div className="chapter-list">
        {order.map((id, i) => {
          const meta = CHAPTERS.find((c) => c.id === id);
          if (!meta) return null;
          return (
            <div className="chapter-row" key={id}>
              <span className="chapter-row-num">{i + 1}</span>
              <span className="chapter-row-icon" aria-hidden="true">{meta.icon}</span>
              <span className="chapter-row-title">{t(meta.titleKey)}</span>
              {!meta.optional ? (
                <span className="chapter-row-fixed">{t("chapters.alwaysIncluded")}</span>
              ) : (
                <div className="chapter-row-actions">
                  <button type="button" className="q-ctrl" onClick={() => move(id, -1)} disabled={i === 0} aria-label={t("chapters.moveUp")}>↑</button>
                  <button type="button" className="q-ctrl" onClick={() => move(id, 1)} disabled={i === order.length - 1} aria-label={t("chapters.moveDown")}>↓</button>
                  <button type="button" className="q-ctrl" onClick={() => toggle(id)} aria-label={`${t("chapters.include")}: ${t(meta.titleKey)}`}>✕</button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {CHAPTERS.some((c) => c.optional && !order.includes(c.id)) && (
        <>
          <p className="chapters-order-label">{t("chapters.include")}</p>
          <div className="chapter-add-list">
            {CHAPTERS.filter((c) => c.optional && !order.includes(c.id)).map((c) => (
              <button type="button" className="chapter-add-btn" key={c.id} onClick={() => toggle(c.id)}>
                <span aria-hidden="true">{c.icon}</span> {t(c.titleKey)} <span className="chapter-add-plus">+</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function QuestionsStep({ gift, update, errors, t }) {
  const questions = gift.questions || [];
  const remaining = MAX_QUESTIONS - questions.length;

  const addQuestion = (preset) => {
    if (questions.length >= MAX_QUESTIONS) return;
    const q = { id: makeId("q"), type: "text", prompt: preset || "", choices: [] };
    update({ questions: [...questions, q] });
  };

  const updateQuestion = (id, patch) => {
    update({ questions: questions.map((q) => q.id === id ? { ...q, ...patch } : q) });
  };
  const removeQuestion = (id) => update({ questions: questions.filter((q) => q.id !== id) });
  const move = (id, dir) => {
    const idx = questions.findIndex((q) => q.id === id);
    if (idx < 0) return;
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= questions.length) return;
    const copy = [...questions];
    const [item] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, item);
    update({ questions: copy });
  };

  const templates = [
    t("questions.template.love.1"),
    t("questions.template.love.2"),
    t("questions.template.love.3"),
    t("questions.template.friend.1"),
    t("questions.template.friend.2"),
    t("questions.template.gratitude.1"),
  ];

  return (
    <div className="questions-step">
      <div className="questions-list">
        {questions.length === 0 && (
          <div className="question-empty">
            <p>{t("questions.empty")}</p>
          </div>
        )}
        {questions.map((q, i) => (
          <div className="question-item" key={q.id}>
            <div className="question-item-head">
              <span className="question-num">#{i + 1}</span>
              <div className="question-controls">
                <button type="button" className="q-ctrl" onClick={() => move(q.id, -1)} disabled={i === 0} aria-label={t("questions.moveUp")}>↑</button>
                <button type="button" className="q-ctrl" onClick={() => move(q.id, 1)} disabled={i === questions.length - 1} aria-label={t("questions.moveDown")}>↓</button>
                <button type="button" className="q-ctrl q-ctrl-remove" onClick={() => removeQuestion(q.id)} aria-label={t("questions.remove")}>{t("questions.remove")}</button>
              </div>
            </div>
            <div className="field">
              <label className="field-label" htmlFor={`q-${q.id}`}>{t("questions.placeholder")}</label>
              <textarea
                id={`q-${q.id}`}
                className="textarea question-textarea"
                value={q.prompt}
                onChange={(e) => updateQuestion(q.id, { prompt: e.target.value })}
                placeholder={t("questions.placeholder")}
                maxLength={200}
                rows={2}
              />
            </div>
            <div className="field question-type-row">
              <label className="field-label" htmlFor={`qt-${q.id}`}>{t("questions.typeLabel")}</label>
              <select id={`qt-${q.id}`} className="select" value={q.type} onChange={(e) => updateQuestion(q.id, { type: e.target.value, choices: e.target.value === "choice" ? (q.choices?.length ? q.choices : ["", ""]) : [] })}>
                <option value="text">{t("questions.type.text")}</option>
                <option value="yesno">{t("questions.type.yesno")}</option>
                <option value="choice">{t("questions.type.choice")}</option>
              </select>
            </div>
            {q.type === "choice" && (
              <div className="field choices-block">
                <label className="field-label" htmlFor={`qc-${q.id}`}>{t("questions.choices")}</label>
                <textarea
                  id={`qc-${q.id}`}
                  className="textarea choices-textarea"
                  value={(q.choices || []).join("\n")}
                  onChange={(e) => updateQuestion(q.id, { choices: e.target.value.split("\n").map((s) => s.slice(0, 80)) })}
                  placeholder={"Option 1\nOption 2\nOption 3"}
                  rows={4}
                />
                <p className="field-hint">{t("questions.choices.hint")}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {errors.questions && <p className="field-error" role="alert">{errors.questions}</p>}

      <div className="questions-actions">
        <button type="button" className="btn btn-secondary" onClick={() => addQuestion("")} disabled={remaining <= 0}>
          {t("questions.add")} ({remaining})
        </button>
      </div>

      <div className="templates-block">
        <p className="field-label">{t("questions.templates")}</p>
        <div className="template-chips">
          {templates.map((tpl, i) => (
            <button type="button" key={i} className="template-chip" onClick={() => addQuestion(tpl)} disabled={remaining <= 0}>
              {tpl}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function PreviewStep({ gift, t, estimatedLength, sizeWarning, storageMode, theme }) {
  const chapters = normalizeChapters(gift.chapters);
  return (
    <div className="preview-step">
      {storageMode === "link" ? (
        <div className={`preview-size preview-size-${sizeWarning}`}>
          <span className="preview-size-icon" aria-hidden="true">{sizeWarning === "ok" ? "✅" : sizeWarning === "warn" ? "⚠️" : "🚫"}</span>
          <div>
            <p className="preview-size-label">{t("share.size", { size: formatBytes(estimatedLength) })}</p>
            <p className="preview-size-note">
              {sizeWarning === "ok" && t("share.sizeOk")}
              {sizeWarning === "warn" && t("share.sizeWarn")}
              {sizeWarning === "hard" && t("share.sizeTooBig")}
            </p>
          </div>
        </div>
      ) : (
        <div className="preview-size preview-size-ok">
          <span className="preview-size-icon" aria-hidden="true">✅</span>
          <div>
            <p className="preview-size-label">{t("step.preview.bookNote")}</p>
          </div>
        </div>
      )}
      <div className="preview-card-wrap">
        <BookCover gift={gift} theme={theme} t={t} compact animated={false} />
      </div>
      <div className="preview-summary">
        <h3>{t("gift.summary")}</h3>
        <div className="preview-summary-grid">
          <div><span>{t("gift.to")}</span><strong>{gift.recipientName || "-"}</strong></div>
          <div><span>{t("gift.from")}</span><strong>{gift.senderName || "-"}</strong></div>
          <div><span>{t("step.category.title")}</span><strong>{t(`cat.${gift.category}`)}</strong></div>
          <div><span>{t("step.photos.title")}</span><strong>{(gift.photos || []).length}</strong></div>
          <div><span>{t("step.questions.title")}</span><strong>{(gift.questions || []).length}</strong></div>
          <div><span>{t("chapters.order")}</span><strong>{chapters.map((c) => t(`book.chapter.${c}`)).join(", ")}</strong></div>
        </div>
      </div>
    </div>
  );
}

function ShareStep({ shareUrl, shareLength, t, copied, doCopy, shareWhatsApp, nativeShare, storageMode, onNew }) {
  return (
    <div className="share-step">
      <div className="share-success">
        <div className="share-success-icon" aria-hidden="true">✓</div>
        <h3 className="share-success-title">{t("step.share.title")}</h3>
        <p className="share-success-desc">{t("step.share.desc")}</p>
      </div>

      <div className="share-link-box">
        <label className="share-link-label" htmlFor="share-url">{t("gift.linkLabel")}</label>
        <div className="share-link-row">
          <input id="share-url" className="input share-link-input" value={shareUrl} readOnly onFocus={(e) => e.target.select()} />
          <button type="button" className="btn btn-primary" onClick={doCopy}>{copied ? t("share.copied") : t("share.copy")}</button>
        </div>
        {storageMode === "link" && <p className="field-hint">{t("share.size", { size: formatBytes(shareLength) })}</p>}
      </div>

      <div className="share-actions">
        <button type="button" className="btn btn-primary" onClick={shareWhatsApp}>{t("share.whatsapp")}</button>
        <button type="button" className="btn btn-secondary" onClick={nativeShare}>{t("share.native")}</button>
        <a className="btn btn-secondary" href={shareUrl} target="_blank" rel="noopener noreferrer">{t("share.openGift")}</a>
      </div>

      <p className="share-note">{t("share.tip")}</p>
      <p className="share-note share-privacy">{storageMode === "supabase" ? t("share.modeNote") : t("share.modeLinkNote")}</p>
      <p className="share-note share-privacy">{t("gift.privacyInline")}</p>

      <div className="share-new">
        <button type="button" className="btn btn-ghost" onClick={onNew}>{t("share.new")}</button>
      </div>
    </div>
  );
}
