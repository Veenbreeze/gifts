import { useReducedMotion } from "framer-motion";
import { useI18n } from "../i18n/I18nContext.jsx";
import { getDesignMeta, getDefaultCardDesign } from "../data/cardDesigns.js";
import { getCardPaletteVars } from "../data/cardPalettes.js";
import { CardArtwork } from "./decor/CardArtwork.jsx";
import "./GiftCard.css";

const EFFECT_COUNTS = {
  snow: 18,
  petals: 12,
  confetti: 16,
  stars: 18,
  firework: 3,
  glow: 4,
  leaves: 8,
};

function EffectLayers({ effects, animated, exporting }) {
  if ((!animated && !exporting) || !effects?.length) return null;
  return (
    <div className={`gc-fx-wrap ${exporting ? "gc-fx-static" : ""}`} aria-hidden="true">
      {effects.map((fx) => {
        const count = EFFECT_COUNTS[fx] || 0;
        if (!count) return null;
        return (
          <div className={`gc-fx gc-fx-${fx}`} key={fx}>
            {Array.from({ length: count }).map((_, i) => (
              <span
                key={i}
                style={{
                  "--i": i,
                  "--left": fx === "firework" ? `${12 + i * 36}%` : `${(i * 37 + (fx.length * 11)) % 96}%`,
                  "--top": fx === "firework" ? `${8 + i * 14}%` : fx === "glow" ? `${8 + i * 21}%` : `${8 + ((i * 19) % 82)}%`,
                  "--drift": `${(i % 7 - 3) * 4}px`,
                  "--delay": `${-((i * 0.73) % 9).toFixed(2)}s`,
                  "--dur": `${9 + (i % 5) * 2.2}s`,
                  "--twinkle": `${2.4 + (i % 6) * 0.35}s`,
                  "--size": `${6 + (i % 4) * 3}px`,
                }}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}

export default function GiftCard({
  gift,
  mode: _mode = "preview",
  className = "",
  onDownloadRef,
  compact = false,
  animated: animatedProp,
  exporting = false,
}) {
  const { t } = useI18n();
  const prefersReduced = useReducedMotion();
  const animated = animatedProp ?? !prefersReduced;

  const category = gift?.category || "custom";
  const cardDesign = gift?.cardDesign || getDefaultCardDesign(category);
  const design = gift?.design || "premium";
  const meta = getDesignMeta(category, cardDesign);
  const paletteVars = getCardPaletteVars(meta.palette);
  const recipient = gift?.recipientName || (compact ? t("preview.sampleName") : "...");
  const sender = gift?.senderName || (compact ? t("preview.sampleSender") : "...");
  const message = gift?.message || (compact ? t("preview.sampleMessage") : "");
  const photoImages = Array.isArray(gift?.photos)
    ? gift.photos.filter((photo) => photo.type?.startsWith("image/") || photo.dataUrl?.startsWith("data:image/"))
    : [];

  return (
    <div
      className={`gift-card gc-theme-${design} gc-design-${cardDesign} gc-cat-${category} ${compact ? "gc-compact" : ""} ${animated && !exporting ? "is-animated" : ""} ${className}`}
      style={paletteVars}
      ref={onDownloadRef}
    >
      <div className="gc-bg" aria-hidden="true" />
      <CardArtwork
        category={category}
        cardDesign={cardDesign}
        animated={animated}
        fit={compact ? "xMidYMid slice" : "none"}
      />
      <EffectLayers effects={meta.effects} animated={animated} exporting={exporting} />

      <div className="gc-inner">
        <div className="gc-plate">
          <div className="gc-top">
            <div className="gc-flourish" aria-hidden="true">
              <span /><i>✦</i><span />
            </div>
            <p className="gc-eyebrow">{t(`cat.${category}`) || t("cat.custom")}</p>
            <h2 className="gc-title">
              <span className="gc-to-label">{t("gift.to")}</span>
              <span className="gc-recipient">{recipient}</span>
            </h2>
            <div className="gc-divider" aria-hidden="true"><span /></div>
          </div>

          <div className="gc-message-wrap">
            {!compact && <p className="gc-message-label">{t("gift.messageTitle")}</p>}
            <div className="gc-message">
              {message
                ? message.split("\n").map((line, i) => <p key={i}>{line || "\u00A0"}</p>)
                : <p className="gc-message-empty">…</p>}
            </div>
          </div>

          {!compact && photoImages.length > 0 && (
            <div className="gc-photos">
              <p className="gc-section-label">{t("gift.photosTitle")}</p>
              <div className={`gc-photos-grid gc-photos-count-${Math.min(photoImages.length, 5)}`}>
                {photoImages.map((p, i) => (
                  <figure className="gc-photo" key={p.id || i}>
                    <img src={p.dataUrl || p.url} alt={`Gift photo ${i + 1}`} loading={exporting ? "eager" : "lazy"} crossOrigin={p.url ? "anonymous" : undefined} />
                  </figure>
                ))}
              </div>
            </div>
          )}

          <div className="gc-footer">
            <div className="gc-from">
              <span className="gc-from-label">{t("gift.from")}</span>
              <span className="gc-from-name">{sender}</span>
            </div>
            <div className="gc-brand-mark">
              <span className="gc-brand-name">Victor Tech</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
