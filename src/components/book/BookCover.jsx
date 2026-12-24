import { useRef, useState } from "react";
import { CardArtwork } from "../decor/CardArtwork.jsx";
import { BookEffects } from "./BookEffects.jsx";
import "./BookCover.css";

export function BookCover({ gift, theme, t, onOpen, opening = false, compact = false, animated = true }) {
  const coverRef = useRef(null);
  const [sheen, setSheen] = useState({ x: 30, y: 20 });
  const recipient = gift.recipientName || t("preview.sampleName");
  const sender = gift.senderName || t("preview.sampleSender");

  const handleMove = (e) => {
    if (!animated || compact) return;
    const rect = coverRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSheen({
      x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });
  };

  const vars = {
    "--book-cover": theme.coverBg,
    "--book-foil": theme.foil,
    "--book-foil-dark": theme.foilDark,
    "--book-cover-ink": theme.coverInk,
    "--book-endpaper": theme.endpaper,
    "--book-label": theme.label,
    "--book-ink": theme.ink,
    "--book-ink-soft": theme.inkSoft,
    "--book-paper": theme.paperBg,
    "--book-accent": theme.accent,
    "--book-display": theme.displayFont,
    "--sheen-x": `${sheen.x}%`,
    "--sheen-y": `${sheen.y}%`,
  };

  return (
    <div
      className={`book-cover-stage ${compact ? "is-compact" : ""} ${opening ? "is-opening" : ""}`}
      style={vars}
      onPointerMove={handleMove}
    >
      <div className="book-cover-3d" ref={coverRef}>
        <div className="book-cover-spine" aria-hidden="true">
          <span className="spine-band spine-band-top" />
          <span className="spine-title">{t("brand.name")}</span>
          <span className="spine-band spine-band-bottom" />
        </div>
        <div className="book-page-block" aria-hidden="true" />

        <div className="book-cover-face book-cover-front">
          <div className="cover-linen" aria-hidden="true" />
          <div className="cover-art" aria-hidden="true">
            <CardArtwork
              category={gift.category}
              cardDesign={gift.cardDesign}
              animated={animated}
              fit="xMidYMid slice"
            />
          </div>
          <div className="cover-emboss-frame" aria-hidden="true">
            <span className="cover-corner tl" />
            <span className="cover-corner tr" />
            <span className="cover-corner bl" />
            <span className="cover-corner br" />
          </div>

          <div className="cover-lettering">
            <p className="cover-kicker foil-text">{t("book.handcraftedFor")}</p>
            <h1 className="cover-recipient foil-text">{recipient}</h1>
            <div className="cover-rule" aria-hidden="true"><i>✦</i></div>
            <p className="cover-category foil-text">{t(`cat.${gift.category}`) || t("cat.custom")}</p>
            <p className="cover-title">{t("book.giftTitle")}</p>
            <p className="cover-from">
              <span>{t("gift.from")}</span>
              <strong>{sender}</strong>
            </p>
          </div>

          {!compact && <BookEffects effects={theme.effects} animated={animated} />}
          <div className="cover-sheen" aria-hidden="true" />
          <div className="cover-vignette" aria-hidden="true" />
        </div>

        <div className="book-cover-face book-cover-inside" aria-hidden="true">
          <div className="cover-endpaper" />
          <div className="cover-endpaper-frame" />
          <p className="inside-monogram">✦</p>
        </div>
      </div>

      {!compact && (
        <button type="button" className="btn btn-primary cover-open-btn" onClick={onOpen} disabled={opening}>
          <span className="cover-open-icon" aria-hidden="true">✦</span>
          {t("gift.open")}
        </button>
      )}
    </div>
  );
}
