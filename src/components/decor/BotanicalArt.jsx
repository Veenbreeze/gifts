import React from "react";

/* Original SVG botanical & celebratory illustrations.
   All artwork is inline, self-contained, and never depends on remote images. */

export function Poinsettia({ x = 0, y = 0, scale = 1, rotate = 0, size: _size = 160, tone = "red", opacity = 1 }) {
  const outer = tone === "ivory" ? "#fff8ec" : tone === "gold" ? "#f2c96a" : "#c81f34";
  const mid = tone === "ivory" ? "#f0e1c8" : tone === "gold" ? "#dba63b" : "#e33547";
  const inner = tone === "ivory" ? "#e6d0ab" : tone === "gold" ? "#c08a2b" : "#a81429";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
      {Array.from({ length: 10 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 36})`}>
          <path d="M0 0 C -16 -20 -34 -48 -8 -78 C 8 -60 20 -38 0 0 Z" fill={outer} stroke={inner} strokeWidth="0.7" />
          <path d="M0 -4 C -9 -24 -18 -48 -5 -68 C 6 -52 10 -30 0 -4 Z" fill={mid} opacity="0.9" />
          <path d="M0 -5 C -4 -22 -7 -40 -2 -56 C 3 -42 4 -22 0 -5 Z" fill={inner} opacity="0.6" />
          <path d="M-4 -32 Q0 -48 4 -32" fill="none" stroke="#fff3d6" strokeWidth="0.6" opacity="0.6" />
        </g>
      ))}
      <circle r="9" fill="#e7c15b" />
      <circle r="5" fill="#fff2bf" />
      {Array.from({ length: 6 }).map((_, i) => (
        <circle key={i} cx={Math.cos(i * Math.PI / 3) * 5.5} cy={Math.sin(i * Math.PI / 3) * 5.5} r="2" fill="#b47e24" />
      ))}
    </g>
  );
}

export function HollySprig({ x = 0, y = 0, scale = 1, rotate = 0, berries = true }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 Q40 -20 95 -10" fill="none" stroke="#2f5b35" strokeWidth="3" strokeLinecap="round" />
      <path d="M18 -9 C -2 -22 4 -46 22 -44 C 34 -36 32 -18 18 -9 Z" fill="#1f5e3a" stroke="#14432a" strokeWidth="1" />
      <path d="M18 -9 C 4 -20 8 -38 21 -39" fill="none" stroke="#4f8d5d" strokeWidth="1" />
      <path d="M44 -15 C 34 -40 52 -58 68 -46 C 72 -30 60 -18 44 -15 Z" fill="#256d45" stroke="#14432a" strokeWidth="1" />
      <path d="M44 -15 C 48 -34 60 -47 66 -44" fill="none" stroke="#5da16c" strokeWidth="1" />
      <path d="M68 -13 C 62 -34 80 -48 94 -36 C 96 -22 84 -14 68 -13 Z" fill="#1f5e3a" stroke="#14432a" strokeWidth="1" />
      <path d="M32 -7 C 30 12 48 22 60 10 C 58 -4 46 -10 32 -7 Z" fill="#256d45" stroke="#14432a" strokeWidth="1" />
      <path d="M60 -9 C 62 8 80 18 92 6 C 88 -6 76 -12 60 -9 Z" fill="#1f5e3a" stroke="#14432a" strokeWidth="1" />
      {berries && (
        <g>
          <circle cx="10" cy="4" r="6.5" fill="#c81f34" />
          <circle cx="22" cy="9" r="7" fill="#df2c42" />
          <circle cx="16" cy="-3" r="6" fill="#b7192c" />
          <circle cx="8" cy="2" r="1.8" fill="#ffd8d8" opacity="0.8" />
          <circle cx="20" cy="7" r="1.8" fill="#ffd8d8" opacity="0.8" />
        </g>
      )}
    </g>
  );
}

export function PineBranch({ x = 0, y = 0, scale = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 Q60 -30 140 -12" fill="none" stroke="#37583b" strokeWidth="2.5" />
      {Array.from({ length: 16 }).map((_, i) => {
        const t = i / 15;
        const px = t * 138;
        const py = -28 * Math.sin(t * Math.PI * 0.9) - t * 8;
        const len = 14 + (1 - t) * 16;
        return (
          <g key={i} transform={`translate(${px} ${py})`}>
            <path d={`M0 0 L ${-len * 0.4} ${-len}`} stroke="#2d6b45" strokeWidth="2.2" strokeLinecap="round" />
            <path d={`M0 0 L ${len * 0.35} ${len * 0.85}`} stroke="#235838" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
}

export function Wreath({ cx = 200, cy = 200, r = 110, variant = "christmas" }) {
  const isXmas = variant === "christmas";
  const isLove = variant === "love";
  const isGold = variant === "gold";
  const leaf = isXmas ? "#1c5b39" : isLove ? "#3c6f4f" : isGold ? "#8e6d2f" : "#5d7a5a";
  const accent = isXmas ? "#c81f34" : isLove ? "#d65d7d" : isGold ? "#d8b05a" : "#e29aa8";
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={leaf} strokeWidth="11" opacity="0.28" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={leaf} strokeWidth="4" strokeDasharray="18 7" opacity="0.7" />
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i / 24) * Math.PI * 2;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        const deg = (a * 180) / Math.PI + 90;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${deg})`}>
            <ellipse cx="-8" cy="0" rx="13" ry="6" fill={leaf} opacity="0.9" transform="rotate(-28)" />
            <ellipse cx="8" cy="0" rx="13" ry="6" fill={leaf} opacity="0.75" transform="rotate(28)" />
            {i % 4 === 0 && <circle cx="0" cy="0" r="4.5" fill={accent} />}
          </g>
        );
      })}
      {isXmas && (
        <g>
          <Poinsettia x={cx - r * 0.72} y={cy - r * 0.72} scale={0.42} />
          <Poinsettia x={cx + r * 0.72} y={cy + r * 0.72} scale={0.36} rotate={25} tone="gold" />
        </g>
      )}
      {isLove && (
        <g>
          <Rose x={cx - r * 0.72} y={cy - r * 0.72} scale={0.42} />
          <Rose x={cx + r * 0.72} y={cy + r * 0.72} scale={0.36} tone="blush" />
        </g>
      )}
    </g>
  );
}

export function Rose({ x = 0, y = 0, scale = 1, rotate = 0, tone = "burgundy", opacity = 1 }) {
  const palettes = {
    burgundy: ["#6e1528", "#9c2440", "#c44662", "#e07d91"],
    red: ["#8f1424", "#c5263c", "#e34e62", "#f48a9a"],
    blush: ["#c98a9b", "#e4b0bd", "#f3cfd6", "#fbe7ea"],
    ivory: ["#d8c3ab", "#ead9c4", "#f6eadd", "#fff7ed"],
    rosegold: ["#b76e68", "#d49387", "#e9b8a8", "#f7d8c7"],
  };
  const p = palettes[tone] || palettes.burgundy;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
      <path d="M0 0 C -38 -10 -60 -42 -38 -72 C -18 -58 -8 -40 0 0 Z" fill={p[0]} />
      <path d="M0 0 C 38 -10 60 -42 38 -72 C 18 -58 8 -40 0 0 Z" fill={p[0]} />
      <path d="M0 0 C -26 -30 -34 -66 -6 -82 C 8 -66 12 -36 0 0 Z" fill={p[1]} />
      <path d="M0 0 C 26 -30 34 -66 6 -82 C -8 -66 -12 -36 0 0 Z" fill={p[1]} />
      <path d="M0 0 C -42 14 -62 44 -36 66 C -14 54 -4 30 0 0 Z" fill={p[0]} />
      <path d="M0 0 C 42 14 62 44 36 66 C 14 54 4 30 0 0 Z" fill={p[0]} />
      <path d="M0 0 C -22 22 -32 50 -8 62 C 6 48 8 24 0 0 Z" fill={p[1]} />
      <path d="M0 0 C 22 22 32 50 8 62 C -6 48 -8 24 0 0 Z" fill={p[2]} />
      <path d="M0 0 C -28 -8 -42 -32 -24 -48 C -8 -40 -2 -20 0 0 Z" fill={p[2]} />
      <path d="M0 0 C 28 -8 42 -32 24 -48 C 8 -40 2 -20 0 0 Z" fill={p[2]} />
      <path d="M0 0 C -18 -18 -20 -40 0 -48 C 14 -38 12 -16 0 0 Z" fill={p[3]} />
      <path d="M0 0 C 18 -18 20 -40 0 -48 C -14 -38 -12 -16 0 0 Z" fill={p[3]} />
      <path d="M0 0 C -12 -10 -12 -26 0 -30 C 10 -24 8 -10 0 0 Z" fill={p[1]} />
      <circle r="5" fill={p[0]} opacity="0.8" />
      <path d="M-10 -6 Q0 -18 10 -6" fill="none" stroke={p[0]} strokeWidth="1.2" opacity="0.7" />
    </g>
  );
}

export function Peony({ x = 0, y = 0, scale = 1, rotate = 0, tone = "blush" }) {
  const palettes = {
    blush: ["#d98fa4", "#ebb0c0", "#f7d0d9", "#fff0f2"],
    coral: ["#d9736a", "#ec9b8e", "#f7c1b3", "#ffeadf"],
    cream: ["#d7c3a5", "#e9d8bc", "#f6ead5", "#fff9ec"],
    lavender: ["#9b86bd", "#b9a8d6", "#d6c9e9", "#f1ebfa"],
  };
  const p = palettes[tone] || palettes.blush;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30})`}>
          <path d="M0 0 C -22 -12 -28 -52 -4 -66 C 16 -56 24 -20 0 0 Z" fill={p[i % 2]} opacity="0.92" />
          <path d="M0 -4 C -10 -22 -12 -46 -2 -56" fill="none" stroke={p[0]} strokeWidth="0.8" opacity="0.45" />
        </g>
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={`i${i}`} transform={`rotate(${i * 45 + 15})`}>
          <path d="M0 0 C -14 -8 -18 -30 -2 -40 C 12 -32 14 -12 0 0 Z" fill={p[3]} opacity="0.95" />
        </g>
      ))}
      <circle r="7" fill="#f4d989" />
      {Array.from({ length: 7 }).map((_, i) => (
        <circle key={`s${i}`} cx={Math.cos(i * 0.9) * 6} cy={Math.sin(i * 0.9) * 6} r="1.6" fill="#b8843b" />
      ))}
    </g>
  );
}

export function Sunflower({ x = 0, y = 0, scale = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d="M0 0 C -11 -14 -12 -50 0 -62 C 12 -50 11 -14 0 0 Z" fill={i % 2 ? "#f2b735" : "#f7c94f"} stroke="#d99822" strokeWidth="0.5" transform={`rotate(${i * 22.5})`} />
      ))}
      <circle r="22" fill="#6b4624" />
      <circle r="17" fill="#7d5229" />
      {Array.from({ length: 18 }).map((_, i) => (
        <circle key={`s${i}`} cx={Math.cos(i * 2.4) * (6 + (i % 3) * 4)} cy={Math.sin(i * 2.4) * (6 + (i % 3) * 4)} r="1.8" fill="#4d2f18" />
      ))}
    </g>
  );
}

export function Lavender({ x = 0, y = 0, scale = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 Q -6 -55 0 -110" fill="none" stroke="#6d8a6b" strokeWidth="2.5" />
      {Array.from({ length: 14 }).map((_, i) => {
        const yy = -20 - i * 6.5;
        const sway = Math.sin(i * 0.4) * 3;
        return (
          <g key={i} transform={`translate(${sway} ${yy})`}>
            <ellipse cx="-5" cy="0" rx="5" ry="3.5" fill={i % 2 ? "#9b83bb" : "#b49bd1"} transform="rotate(-25)" />
            <ellipse cx="5" cy="0" rx="5" ry="3.5" fill={i % 2 ? "#8d74af" : "#ab92ca"} transform="rotate(25)" />
          </g>
        );
      })}
    </g>
  );
}

export function Eucalyptus({ x = 0, y = 0, scale = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 Q 20 -55 10 -120" fill="none" stroke="#7a9b8e" strokeWidth="2" />
      {Array.from({ length: 9 }).map((_, i) => {
        const t = i / 8;
        const py = -18 - t * 95;
        const px = 18 * Math.sin(t * Math.PI * 0.85);
        return (
          <g key={i} transform={`translate(${px} ${py})`}>
            <circle cx="-10" cy="-4" r="8" fill="#9dbcb0" opacity="0.9" />
            <circle cx="10" cy="-4" r="8" fill="#89ab9d" opacity="0.9" />
          </g>
        );
      })}
    </g>
  );
}

export function BotanicalLeaf({ x = 0, y = 0, scale = 1, rotate = 0, color = "#4c7c59" }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 C -14 -24 -10 -64 0 -86 C 14 -64 16 -24 0 0 Z" fill={color} opacity="0.9" />
      <path d="M0 -2 L 0 -82" stroke="#e8f0e2" strokeWidth="1" opacity="0.5" />
      {[18, 34, 50, 66].map((v) => (
        <g key={v}>
          <path d={`M0 -${v} L -8 -${v + 10}`} stroke="#e8f0e2" strokeWidth="0.7" opacity="0.4" />
          <path d={`M0 -${v} L 8 -${v + 10}`} stroke="#e8f0e2" strokeWidth="0.7" opacity="0.4" />
        </g>
      ))}
    </g>
  );
}

export function Butterfly({ x = 0, y = 0, scale = 1, rotate = 0, color = "#e07d91" }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 C -30 -34 -48 -12 -28 6 C -42 24 -24 40 0 10 Z" fill={color} opacity="0.92" />
      <path d="M0 0 C 30 -34 48 -12 28 6 C 42 24 24 40 0 10 Z" fill={color} opacity="0.92" />
      <path d="M-2 4 C -18 -14 -30 -2 -18 10 C -28 20 -16 28 -2 12 Z" fill="#fff5e8" opacity="0.6" />
      <path d="M2 4 C 18 -14 30 -2 18 10 C 28 20 16 28 2 12 Z" fill="#fff5e8" opacity="0.6" />
      <ellipse cx="0" cy="8" rx="2.5" ry="14" fill="#5b3a32" />
      <path d="M-1 -5 Q -8 -16 -12 -18 M1 -5 Q 8 -16 12 -18" stroke="#5b3a32" strokeWidth="1" fill="none" />
    </g>
  );
}

export function Mistletoe({ x = 0, y = 0, scale = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 Q 20 -30 50 -55" fill="none" stroke="#3b6b42" strokeWidth="2.2" />
      <ellipse cx="12" cy="-16" rx="12" ry="6" fill="#4a8652" transform="rotate(-40 12 -16)" />
      <ellipse cx="28" cy="-30" rx="12" ry="6" fill="#3e7848" transform="rotate(-30 28 -30)" />
      <ellipse cx="42" cy="-45" rx="12" ry="6" fill="#4a8652" transform="rotate(-40 42 -45)" />
      <circle cx="22" cy="-12" r="5.5" fill="#fff8e8" stroke="#d8ccb4" strokeWidth="0.7" />
      <circle cx="34" cy="-18" r="5.5" fill="#fff8e8" stroke="#d8ccb4" strokeWidth="0.7" />
      <circle cx="28" cy="-24" r="5" fill="#f3ebd9" stroke="#d8ccb4" strokeWidth="0.7" />
    </g>
  );
}

export function GoldOrnament({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <line x1="0" y1="-40" x2="0" y2="-22" stroke="#d4a24c" strokeWidth="1.2" />
      <rect x="-5" y="-25" width="10" height="6" rx="1" fill="#e4bd68" />
      <circle cx="0" cy="0" r="22" fill="#e2b856" stroke="#c59333" strokeWidth="1" />
      <circle cx="-6" cy="-7" r="6" fill="#fff3c4" opacity="0.7" />
      <path d="M-22 0 H22 M0 -22 V22 M-15 -15 L15 15 M15 -15 L-15 15" stroke="#fff2be" strokeWidth="0.8" opacity="0.45" />
    </g>
  );
}

export function HeartOrnament({ x = 0, y = 0, scale = 1, color = "#c44662" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 18 C -28 -4 -36 -26 -20 -36 C -8 -42 0 -30 0 -24 C 0 -30 8 -42 20 -36 C 36 -26 28 -4 0 18 Z" fill={color} opacity="0.9" />
      <path d="M0 12 C -20 -4 -26 -20 -16 -28 C -8 -32 -2 -24 0 -20" fill="none" stroke="#fff" strokeWidth="1.2" opacity="0.55" />
    </g>
  );
}

export function Firework({ x = 0, y = 0, scale = 1, color = "#f2c96a", rays = 16 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {Array.from({ length: rays }).map((_, i) => {
        const a = (i / rays) * Math.PI * 2;
        const len = 26 + (i % 3) * 10;
        return (
          <g key={i}>
            <line x1={Math.cos(a) * 8} y1={Math.sin(a) * 8} x2={Math.cos(a) * len} y2={Math.sin(a) * len} stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
            <circle cx={Math.cos(a) * (len + 4)} cy={Math.sin(a) * (len + 4)} r="2" fill="#fff4cf" />
          </g>
        );
      })}
      <circle r="4" fill="#fff6d6" />
    </g>
  );
}

export function Cake({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="42" rx="56" ry="8" fill="#d8c8b8" opacity="0.35" />
      <rect x="-46" y="8" width="92" height="34" rx="6" fill="#f7e2d4" stroke="#e2bda8" />
      <path d="M-46 20 Q -34 30 -22 20 Q -10 30 2 20 Q 14 30 26 20 Q 38 30 46 20 L46 8 L-46 8 Z" fill="#f6b8c4" />
      <rect x="-34" y="-18" width="68" height="28" rx="5" fill="#fff4e8" stroke="#e2bda8" />
      <path d="M-34 -6 Q -22 4 -10 -6 Q 2 4 14 -6 Q 26 4 34 -6 L34 -18 L-34 -18 Z" fill="#fbe0b8" />
      {[-20, -4, 12, 26].map((cx, i) => (
        <g key={i}>
          <rect x={cx - 2} y="-32" width="4" height="14" rx="1" fill="#f5d16b" />
          <ellipse cx={cx} cy="-35" rx="3.5" ry="6" fill="#ff9e4a" />
          <ellipse cx={cx} cy="-36" rx="1.4" ry="3" fill="#fff0b8" />
        </g>
      ))}
    </g>
  );
}

export function Balloon({ x = 0, y = 0, scale = 1, color = "#f28aad", rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="22" ry="28" fill={color} />
      <ellipse cx="-7" cy="-9" rx="5" ry="9" fill="#fff" opacity="0.45" transform="rotate(-18 -7 -9)" />
      <path d="M-4 27 L0 32 L4 27 Z" fill={color} />
      <path d="M0 32 Q 8 48 -2 66 Q -10 82 2 96" fill="none" stroke="#c7b8a8" strokeWidth="1" />
    </g>
  );
}

export function Sparkle({ x = 0, y = 0, scale = 1, color = "#e7c15b" }) {
  return (
    <path
      d={`M ${x} ${y - 12 * scale} Q ${x + 2 * scale} ${y - 2 * scale} ${x + 12 * scale} ${y} Q ${x + 2 * scale} ${y + 2 * scale} ${x} ${y + 12 * scale} Q ${x - 2 * scale} ${y + 2 * scale} ${x - 12 * scale} ${y} Q ${x - 2 * scale} ${y - 2 * scale} ${x} ${y - 12 * scale} Z`}
      fill={color}
    />
  );
}

export function FairyLights({ width = 400, y = 18, count = 14, colors = ["#ffd76a", "#fff0be", "#f4a261", "#fff7db"] }) {
  return (
    <g>
      <path d={`M 0 ${y} Q ${width / 2} ${y + 36} ${width} ${y}`} fill="none" stroke="#5c523e" strokeWidth="1.5" opacity="0.65" />
      {Array.from({ length: count }).map((_, i) => {
        const t = (i + 0.5) / count;
        const px = t * width;
        const py = y + 36 * (4 * t * (1 - t));
        return (
          <g key={i} className={`gc-bulb gc-bulb-${i % 4}`}>
            <circle cx={px} cy={py + 4} r="6.5" fill={colors[i % colors.length]} opacity="0.28" />
            <circle cx={px} cy={py + 4} r="3.2" fill={colors[i % colors.length]} />
            <circle cx={px - 1} cy={py + 3} r="1" fill="#fff" opacity="0.9" />
          </g>
        );
      })}
    </g>
  );
}
