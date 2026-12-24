import { useState } from "react";
import "./FinalGiftBox.css";

export function FinalGiftBox({ t, gift, onOpen, animated = true }) {
  const [opened, setOpened] = useState(false);
  const open = () => {
    if (opened) return;
    setOpened(true);
    onOpen?.();
  };

  return (
    <div className={`final-box-wrap ${opened ? "is-opened" : ""}`}>
      <button type="button" className="final-box-button" onClick={open} aria-expanded={opened}>
        <span className="final-box-3d" aria-hidden="true">
          <span className="final-box-glow" />
          <span className="final-box-base" />
          <span className="final-box-ribbon-v" />
          <span className="final-box-ribbon-h" />
          <span className="final-box-lid">
            <span className="final-box-bow">
              <i /><i /><b />
            </span>
          </span>
        </span>
        {!opened && <span className="final-box-cue">{t("book.tapToOpenBox")}</span>}
      </button>
      <div className={`final-surprise ${opened ? "visible" : ""}`}>
        {opened && (
          <>
            {animated && (
              <div className="final-confetti" aria-hidden="true">
                {Array.from({ length: 22 }).map((_, i) => (
                  <span key={i} style={{ "--i": i, "--x": `${(i * 41) % 100}%`, "--delay": `${(i % 6) * 0.08}s` }} />
                ))}
              </div>
            )}
            <p className="final-surprise-kicker">{t("book.surpriseKicker")}</p>
            <h3 className="final-surprise-title">{t("book.surpriseTitle", { name: gift.recipientName || t("preview.sampleName") })}</h3>
            <p className="final-surprise-text">{t("book.surpriseText")}</p>
            <div className="final-surprise-seal" aria-hidden="true">✦</div>
          </>
        )}
      </div>
    </div>
  );
}
