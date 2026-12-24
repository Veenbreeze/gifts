import { useRef, useState } from "react";
import "./GiftEnvelope.css";

export function GiftEnvelope({ gift, t, theme, onOpen, opening, animated = true }) {
  const [sheen, setSheen] = useState({ x: 30, y: 20 });
  const ref = useRef(null);
  const recipient = gift.recipientName || t("preview.sampleName");
  const sender = gift.senderName || t("preview.sampleSender");

  const handleMove = (e) => {
    if (!animated) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setSheen({
      x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });
  };

  return (
    <div
      className={`envelope-stage ${opening ? "is-opening" : ""}`}
      style={{
        "--book-foil": theme.foil,
        "--book-foil-dark": theme.foilDark,
        "--book-cover": theme.coverBg,
        "--book-endpaper": theme.endpaper,
        "--book-display": theme.displayFont,
        "--env-sheen-x": `${sheen.x}%`,
        "--env-sheen-y": `${sheen.y}%`,
      }}
      onPointerMove={handleMove}
      ref={ref}
    >
      <div className="envelope-3d">
        <div className="env-back" aria-hidden="true">
          <div className="env-linen" />
          <div className="env-foil-frame" />
        </div>

        <div className="env-letter">
          <p className="env-kicker">{t("book.envelopeKicker")}</p>
          <div className="env-to">
            <span className="env-label">{t("book.envelopeTo")}</span>
            <h2>{recipient}</h2>
          </div>
          <div className="env-divider" aria-hidden="true"><i>✦</i></div>
          <p className="env-note">{t("book.envelopeNote")}</p>
          <p className="env-from">
            <span>{t("gift.from")}</span>
            <strong>{sender}</strong>
          </p>
          <div className="env-wax" aria-hidden="true"><span>✦</span></div>
        </div>

        <div className="env-front" aria-hidden="true">
          <div className="env-flap-left" />
          <div className="env-flap-right" />
          <div className="env-flap-bottom" />
          <div className="env-front-seal" />
        </div>

        <div className="env-flap-top" aria-hidden="true">
          <div className="env-flap-inner" />
          <div className="env-flap-foil" />
        </div>

        <div className="env-sheen" aria-hidden="true" />
      </div>

      <button type="button" className="btn btn-primary env-open-btn" onClick={onOpen} disabled={opening}>
        <span aria-hidden="true">✉</span> {t("book.openEnvelope")}
      </button>
    </div>
  );
}
