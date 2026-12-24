import { useState } from "react";
import { CardArtwork } from "../decor/CardArtwork.jsx";
import { FinalGiftBox } from "./FinalGiftBox.jsx";
import "./BookPages.css";

function CornerFlourish({ position }) {
  return (
    <svg className={`page-corner corner-${position}`} viewBox="0 0 80 80" aria-hidden="true">
      <path d="M4 76V20Q4 4 20 4H76" fill="none" stroke="var(--book-foil)" strokeWidth="1.4" opacity="0.85" />
      <path d="M11 68V24Q11 11 24 11H68" fill="none" stroke="var(--book-foil)" strokeWidth="0.7" opacity="0.6" />
      <path d="M18 18c8 0 14-4 16-10-2 8-8 14-16 16 6 2 10 8 10 16-4-8-10-12-18-12 8-2 12-6 8-10z" fill="var(--book-foil)" opacity="0.5" />
      <circle cx="28" cy="28" r="2" fill="var(--book-foil)" opacity="0.8" />
    </svg>
  );
}

export function PageFrame({ page, pageNumber, t, gift, children }) {
  const chapterTitle = page.chapter === "endpaper" ? "" : t(`book.chapter.${page.chapter}`);
  return (
    <article className={`book-page book-page-${page.chapter}`}>
      <div className="page-paper-grain" aria-hidden="true" />
      <div className="page-floral-bg" aria-hidden="true">
        <CardArtwork
          category={gift.category}
          cardDesign={gift.cardDesign}
          animated={false}
          fit="xMidYMid slice"
        />
      </div>
      <div className="page-frame-line" aria-hidden="true" />
      <CornerFlourish position="tl" />
      <CornerFlourish position="tr" />
      <CornerFlourish position="bl" />
      <CornerFlourish position="br" />

      <div className="page-content">
        {chapterTitle && (
          <header className="page-chapter-head">
            <span className="page-chapter-icon" aria-hidden="true">✦</span>
            <h3>{chapterTitle}</h3>
            <span className="page-chapter-icon" aria-hidden="true">✦</span>
          </header>
        )}
        <div className="page-body">{children}</div>
      </div>

      <footer className="page-footer">
        <span className="page-number">✦ {pageNumber} ✦</span>
        <span className="page-brand">{t("brand.name")}</span>
      </footer>
    </article>
  );
}

function WelcomePage({ gift, t }) {
  const date = gift.createdAt ? new Date(gift.createdAt) : new Date(0);
  const formatted = Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  return (
    <div className="page-welcome">
      <div className="welcome-seal" aria-hidden="true">
        <span>✦</span>
      </div>
      <p className="page-kicker">{t("book.welcomeKicker")}</p>
      <h2 className="welcome-name">{gift.recipientName || t("preview.sampleName")}</h2>
      <div className="page-ornament" aria-hidden="true"><i>❧</i></div>
      <p className="welcome-copy">{t("book.welcomeText", { category: t(`cat.${gift.category}`) })}</p>
      <div className="welcome-meta">
        <span>{formatted}</span>
        <span className="meta-dot">•</span>
        <span>{t("gift.from")} {gift.senderName || t("preview.sampleSender")}</span>
      </div>
    </div>
  );
}

function QuestionsPage({ page, answers, onAnswer, t }) {
  const items = page.items || [];
  if (!items.length) {
    return <p className="page-empty-note">{t("book.noQuestionsPage")}</p>;
  }
  return (
    <div className="page-questions">
      <p className="page-section-sub">{t("gift.questionsSubtitle")}</p>
      <div className="question-list">
        {items.map((q) => {
          const index = (page.questionStart || 0) + items.indexOf(q) + 1;
          const value = answers?.[q.id] || "";
          return (
            <div className="question-item" key={q.id}>
              <p className="question-prompt">
                <span className="question-num">{index}</span>
                <span>{q.prompt}</span>
              </p>
              {q.type === "yesno" ? (
                <div className="question-choices" role="group" aria-label={q.prompt}>
                  {["yes", "no"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`choice-chip ${value === opt ? "selected" : ""}`}
                      onClick={() => onAnswer(q.id, opt)}
                      aria-pressed={value === opt}
                    >
                      {t(opt === "yes" ? "gift.yes" : "gift.no")}
                    </button>
                  ))}
                </div>
              ) : q.type === "choice" ? (
                <div className="question-choices" role="group" aria-label={q.prompt}>
                  {(q.choices || []).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`choice-chip ${value === opt ? "selected" : ""}`}
                      onClick={() => onAnswer(q.id, opt)}
                      aria-pressed={value === opt}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <textarea
                  className="question-input"
                  rows={2}
                  value={value}
                  onChange={(e) => onAnswer(q.id, e.target.value)}
                  placeholder={t("gift.answerPlaceholder")}
                  aria-label={q.prompt}
                  maxLength={1000}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MessagePage({ page, gift, t }) {
  const paragraphs = String(page.text || "").split(/\n+/).filter(Boolean);
  return (
    <div className="page-message">
      {paragraphs.map((p, i) => (
        <p key={i} className={`message-paragraph ${i === 0 ? "has-dropcap" : ""}`}>{p}</p>
      ))}
      <div className="page-ornament" aria-hidden="true"><i>✦</i></div>
      <p className="message-signature">{t("gift.from")} <strong>{gift.senderName || t("preview.sampleSender")}</strong></p>
    </div>
  );
}

function GalleryPage({ page, t, onLightbox }) {
  const items = page.items || [];
  if (!items.length) return <p className="page-empty-note">{t("book.noPhotosPage")}</p>;
  return (
    <div className="page-gallery">
      <div className={`gallery-grid gallery-count-${items.length}`}>
        {items.map((photo, i) => {
          const src = photo.url || photo.dataUrl;
          if (photo.type === "application/pdf" || (!src && photo.name?.toLowerCase().endsWith(".pdf"))) {
            return (
              <a className="gallery-file" href={photo.url || "#"} target="_blank" rel="noreferrer" key={photo.id || i}>
                <span aria-hidden="true">📄</span>
                <strong>{photo.name || `Attachment ${i + 1}`}</strong>
              </a>
            );
          }
          return (
            <figure className="gallery-photo" key={photo.id || i}>
              <button type="button" onClick={() => src && onLightbox?.(src, photo.name)} aria-label={t("book.viewPhoto", { n: i + 1 })}>
                {src ? <img src={src} alt={photo.name || t("book.photoAlt", { n: i + 1 })} loading="lazy" /> : <span className="gallery-placeholder">✦</span>}
              </button>
              {photo.name && <figcaption>{photo.name}</figcaption>}
            </figure>
          );
        })}
      </div>
    </div>
  );
}

function SurprisePage({ gift, t, animated, onSound }) {
  return (
    <div className="page-surprise">
      <p className="page-kicker">{t("book.chapter.surprise")}</p>
      <div className="page-ornament" aria-hidden="true"><i>✧</i></div>
      <FinalGiftBox gift={gift} t={t} animated={animated} onOpen={onSound} />
    </div>
  );
}

function ClosingPage({ gift, t, onSendAnswers, onCopyAnswers, hasQuestions }) {
  return (
    <div className="page-closing">
      <div className="closing-crest" aria-hidden="true">♡</div>
      <h2 className="closing-title">{t("gift.thankyouTitle").replace(" 💛", "")}</h2>
      <p className="closing-text">{t("gift.thankyouSubtitle")}</p>
      <div className="page-ornament" aria-hidden="true"><i>✦</i></div>
      <p className="closing-signature">
        <span>{t("gift.from")}</span>
        <strong>{gift.senderName || t("preview.sampleSender")}</strong>
      </p>
      {hasQuestions && (
        <div className="closing-actions">
          {gift.senderWhatsApp && (
            <button type="button" className="btn btn-primary" onClick={onSendAnswers}>
              {t("gift.sendAnswers")}
            </button>
          )}
          <button type="button" className="btn btn-secondary" onClick={onCopyAnswers}>
            {t("gift.copyAnswers")}
          </button>
          <p className="closing-note">{gift.senderWhatsApp ? t("gift.answersNote") : t("gift.privacyInline")}</p>
        </div>
      )}
      <p className="closing-brand">{t("brand.vision")}</p>
    </div>
  );
}

function EndpaperPage({ gift, t }) {
  return (
    <div className="page-endpaper">
      <span className="endpaper-monogram">✦</span>
      <p>{t("book.endpaperText", { name: gift.senderName || t("preview.sampleSender") })}</p>
      <span className="endpaper-rule" aria-hidden="true" />
    </div>
  );
}

export function BookPageContent({ page, pageNumber, gift, t, answers, onAnswer, onLightbox, onSendAnswers, onCopyAnswers, animated, onSound }) {
  const hasQuestions = (gift.questions || []).length > 0;
  return (
    <PageFrame page={page} pageNumber={pageNumber} t={t} gift={gift}>
      {page.chapter === "welcome" && <WelcomePage gift={gift} t={t} />}
      {page.chapter === "questions" && <QuestionsPage page={page} answers={answers} onAnswer={onAnswer} t={t} />}
      {page.chapter === "message" && <MessagePage page={page} gift={gift} t={t} />}
      {page.chapter === "gallery" && <GalleryPage page={page} t={t} onLightbox={onLightbox} />}
      {page.chapter === "surprise" && <SurprisePage gift={gift} t={t} animated={animated} onSound={onSound} />}
      {page.chapter === "closing" && (
        <ClosingPage gift={gift} t={t} hasQuestions={hasQuestions} onSendAnswers={onSendAnswers} onCopyAnswers={onCopyAnswers} />
      )}
      {page.chapter === "endpaper" && <EndpaperPage gift={gift} t={t} />}
    </PageFrame>
  );
}

export function PhotoLightbox({ src, name, t, onClose }) {
  const [zoom, setZoom] = useState(false);
  if (!src) return null;
  return (
    <div className="photo-lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <button type="button" className="lightbox-close" onClick={onClose} aria-label={t("preview.close")}>×</button>
      <img
        src={src}
        alt={name || ""}
        className={zoom ? "zoomed" : ""}
        onClick={(e) => { e.stopPropagation(); setZoom((z) => !z); }}
      />
    </div>
  );
}
