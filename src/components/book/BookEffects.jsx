import { useId } from "react";
import "./BookEffects.css";

const COUNTS = {
  snow: 16,
  petals: 12,
  confetti: 14,
  stars: 16,
  firework: 3,
  glow: 4,
  leaves: 8,
};

function particleStyle(i, fx) {
  const left = fx === "firework" ? `${10 + i * 38}%` : `${(i * 37 + fx.length * 13) % 94}%`;
  const top = fx === "firework" ? `${8 + i * 15}%` : fx === "glow" ? `${8 + i * 22}%` : `${8 + ((i * 19) % 80)}%`;
  return {
    "--left": left,
    "--top": top,
    "--drift": `${((i % 7) - 3) * 5}px`,
    "--delay": `${-((i * 0.71) % 9).toFixed(2)}s`,
    "--dur": `${8 + (i % 5) * 2.1}s`,
    "--twinkle": `${2.2 + (i % 6) * 0.3}s`,
    "--size": `${6 + (i % 4) * 3}px`,
  };
}

export function BookEffects({ effects = [], animated = true }) {
  if (!animated || !effects?.length) return null;
  return (
    <div className="book-fx" aria-hidden="true">
      {effects.filter((fx) => COUNTS[fx]).map((fx) => (
        <div className={`book-fx-layer fx-${fx}`} key={fx}>
          {Array.from({ length: COUNTS[fx] }).map((_, i) => (
            <span key={i} style={particleStyle(i, fx)} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function SparkleBurst({ active, onDone }) {
  const uid = useId().replace(/:/g, "");
  if (!active) return null;
  return (
    <div className="sparkle-burst" aria-hidden="true" onAnimationEnd={onDone}>
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          style={{
            "--angle": `${i * 20}deg`,
            "--dist": `${70 + (i % 4) * 35}px`,
            "--delay": `${(i % 5) * 0.045}s`,
          }}
        />
      ))}
      <svg className="sparkle-burst-ring" viewBox="0 0 200 200">
        <defs>
          <radialGradient id={`sp-${uid}`}>
            <stop offset="0%" stopColor="#fff6cf" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#e8c67a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="95" fill={`url(#sp-${uid})`} />
      </svg>
    </div>
  );
}
