import React, { useId } from "react";
import {
  Poinsettia, HollySprig, PineBranch, Wreath, Rose, Peony, Sunflower, Lavender,
  Eucalyptus, BotanicalLeaf, Butterfly, Mistletoe, GoldOrnament, HeartOrnament,
  Firework, Cake, Balloon, Sparkle, FairyLights,
} from "./BotanicalArt.jsx";

/* Each card design has a distinct composition, palette and ornamental layout.
   No two categories share the same frame. Artwork frames the content rather than covering it. */

const ART_BY_DESIGN = {
  // CHRISTMAS
  "poinsettia-gold": ({ W, H }) => (
    <>
      <rect x="18" y="18" width={W - 36} height={H - 36} rx="18" fill="none" stroke="#d4a85a" strokeWidth="2.5" />
      <rect x="28" y="28" width={W - 56} height={H - 56} rx="12" fill="none" stroke="#d4a85a" strokeWidth="0.8" strokeDasharray="4 6" opacity="0.8" />
      <FairyLights width={W} y={20} />
      <Poinsettia x={88} y={92} scale={0.78} rotate={-12} />
      <Poinsettia x={W - 88} y={H - 92} scale={0.66} rotate={156} tone="gold" />
      <HollySprig x={20} y={H - 90} scale={1.05} rotate={-8} />
      <HollySprig x={W - 20} y={88} scale={1.05} rotate={172} />
      <PineBranch x={30} y={48} scale={0.9} rotate={8} />
      <PineBranch x={W - 30} y={H - 48} scale={0.9} rotate={188} />
      {[0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={60 + i * 95} y={H - 44} scale={0.7} color="#f2cc7a" />)}
    </>
  ),
  "winter-wreath": ({ W, H }) => (
    <>
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="22" fill="none" stroke="#e3d3b6" strokeWidth="1.8" />
      <circle cx={W / 2} cy={H / 2} r={Math.min(W, H) * 0.39} fill="none" stroke="#c9a55c" strokeWidth="1" strokeDasharray="2 7" opacity="0.7" />
      <Wreath cx={W / 2} cy={H / 2} r={Math.min(W, H) * 0.36} variant="christmas" />
      <Poinsettia x={62} y={72} scale={0.52} rotate={-20} tone="ivory" />
      <Poinsettia x={W - 62} y={H - 72} scale={0.52} rotate={160} />
      <Mistletoe x={W - 155} y={55} scale={1} rotate={12} />
      <GoldOrnament x={70} y={H - 80} scale={0.85} />
      <GoldOrnament x={W - 70} y={90} scale={0.7} />
    </>
  ),
  "holly-lights": ({ W, H }) => (
    <>
      <path d={`M18 18 H${W - 18} V${H - 18} H18 Z`} fill="none" stroke="#b32635" strokeWidth="6" />
      <path d={`M30 30 H${W - 30} V${H - 30} H30 Z`} fill="none" stroke="#d9b25c" strokeWidth="1.4" />
      <FairyLights width={W} y={26} count={16} />
      <FairyLights width={W} y={H - 30} count={16} colors={["#fff4cf", "#ffd76a", "#f7bfae", "#fff"]} />
      <HollySprig x={24} y={H - 115} scale={1.2} rotate={-18} />
      <HollySprig x={W - 24} y={115} scale={1.2} rotate={162} />
      <Mistletoe x={40} y={58} scale={1.1} rotate={-8} />
      <Mistletoe x={W - 40} y={H - 58} scale={1.1} rotate={172} />
      <Poinsettia x={W - 92} y={92} scale={0.52} tone="red" />
      <Poinsettia x={92} y={H - 92} scale={0.52} tone="gold" />
    </>
  ),
  "snowy-pine": ({ W, H }) => (
    <>
      <rect x="20" y="20" width={W - 40} height={H - 40} rx="14" fill="none" stroke="#cad9cf" strokeWidth="1.5" />
      <rect x="30" y="30" width={W - 60} height={H - 60} rx="8" fill="none" stroke="#dce6df" strokeWidth="0.8" />
      <PineBranch x={0} y={72} scale={1.3} rotate={12} />
      <PineBranch x={W} y={H - 72} scale={1.3} rotate={192} />
      <PineBranch x={0} y={H - 60} scale={0.95} rotate={-16} />
      <PineBranch x={W} y={60} scale={0.95} rotate={164} />
      <GoldOrnament x={W - 88} y={100} scale={0.8} />
      <GoldOrnament x={88} y={H - 100} scale={0.72} />
      <HollySprig x={W - 130} y={H - 36} scale={0.9} rotate={165} berries />
      <Sparkle x={70} y={70} scale={1.1} color="#fff8df" />
      <Sparkle x={W - 70} y={H - 70} scale={0.9} color="#fff8df" />
    </>
  ),

  // NEW YEAR
  "midnight-fireworks": ({ W, H }) => (
    <>
      <rect x="14" y="14" width={W - 28} height={H - 28} rx="18" fill="none" stroke="#d4af5c" strokeWidth="2" />
      <rect x="24" y="24" width={W - 48} height={H - 48} rx="12" fill="none" stroke="#d4af5c" strokeWidth="0.7" opacity="0.7" />
      <Firework x={92} y={92} scale={1.25} color="#f2cb6b" />
      <Firework x={W - 92} y={108} scale={1} color="#fbe6a6" />
      <Firework x={W - 78} y={H - 96} scale={1.15} color="#e9b84d" />
      <Firework x={84} y={H - 88} scale={0.85} color="#fff0c2" />
      {Array.from({ length: 14 }).map((_, i) => (
        <Sparkle key={i} x={40 + ((i * 83) % (W - 80))} y={40 + ((i * 127) % (H - 80))} scale={0.5 + (i % 3) * 0.2} color="#f3d483" />
      ))}
    </>
  ),
  "golden-bloom": ({ W, H }) => (
    <>
      <rect x="18" y="18" width={W - 36} height={H - 36} rx="16" fill="none" stroke="#d8b463" strokeWidth="2.2" />
      <path d={`M32 42 H${W - 32} M32 ${H - 42} H${W - 32}`} stroke="#e6c97c" strokeWidth="0.9" />
      <Peony x={76} y={88} scale={0.72} tone="cream" />
      <Peony x={W - 76} y={H - 88} scale={0.72} tone="cream" />
      <Peony x={W - 82} y={84} scale={0.5} tone="blush" />
      <Peony x={82} y={H - 84} scale={0.5} tone="blush" />
      <BotanicalLeaf x={40} y={155} scale={0.8} rotate={-40} color="#b79a55" />
      <BotanicalLeaf x={W - 40} y={H - 155} scale={0.8} rotate={140} color="#b79a55" />
      <Sparkle x={W / 2} y={48} scale={1.2} color="#f5d887" />
      <Sparkle x={W / 2} y={H - 48} scale={1.2} color="#f5d887" />
    </>
  ),
  "starlit-celebration": ({ W, H }) => (
    <>
      <rect x="14" y="14" width={W - 28} height={H - 28} rx="22" fill="none" stroke="#c9a44e" strokeWidth="1.2" strokeDasharray="6 5" />
      <rect x="26" y="26" width={W - 52} height={H - 52} rx="14" fill="none" stroke="#e8ce8a" strokeWidth="0.7" />
      <circle cx={W / 2} cy={H / 2} r={Math.min(W, H) * 0.36} fill="none" stroke="#e6c675" strokeWidth="0.8" opacity="0.5" />
      <Firework x={W / 2} y={64} scale={1} color="#f6db8d" rays={20} />
      <Firework x={64} y={H - 64} scale={0.75} color="#e6bd5e" />
      <Firework x={W - 64} y={H - 64} scale={0.75} color="#e6bd5e" />
      {Array.from({ length: 18 }).map((_, i) => (
        <circle key={i} cx={40 + ((i * 71) % (W - 80))} cy={40 + ((i * 97) % (H - 80))} r={i % 3 === 0 ? 2.4 : 1.4} fill="#fae6aa" opacity="0.85" />
      ))}
    </>
  ),
  "ribbon-countdown": ({ W, H }) => (
    <>
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="10" fill="none" stroke="#d4af5c" strokeWidth="3" />
      <path d={`M16 ${H / 2} H${W - 16}`} stroke="#d4af5c" strokeWidth="0.8" opacity="0.5" />
      <path d={`M${W / 2} 16 V${H - 16}`} stroke="#d4af5c" strokeWidth="0.8" opacity="0.5" />
      <path d="M40 40 L96 96 L40 152 Z" fill="#d4af5c" opacity="0.8" />
      <path d={`M${W - 40} ${H - 40} L${W - 96} ${H - 96} L${W - 40} ${H - 152} Z`} fill="#d4af5c" opacity="0.8" />
      <GoldOrnament x={W - 80} y={82} scale={1.05} />
      <GoldOrnament x={80} y={H - 82} scale={1.05} />
      <Sparkle x={W / 2} y={42} scale={1.1} />
      <Sparkle x={W / 2} y={H - 42} scale={1.1} />
      <Firework x={88} y={88} scale={0.7} />
      <Firework x={W - 88} y={H - 88} scale={0.7} />
    </>
  ),

  // LOVE & ROMANCE
  "rose-frame": ({ W, H }) => (
    <>
      <rect x="18" y="18" width={W - 36} height={H - 36} rx="20" fill="none" stroke="#c9a27a" strokeWidth="2" />
      <rect x="28" y="28" width={W - 56} height={H - 56} rx="12" fill="none" stroke="#dfbfaa" strokeWidth="0.8" />
      <Rose x={70} y={86} scale={0.75} tone="burgundy" />
      <Rose x={W - 70} y={H - 86} scale={0.75} tone="blush" rotate={140} />
      <Rose x={W - 72} y={80} scale={0.5} tone="rosegold" rotate={40} />
      <Rose x={72} y={H - 80} scale={0.5} tone="red" rotate={-40} />
      <BotanicalLeaf x={40} y={150} scale={0.9} rotate={-35} />
      <BotanicalLeaf x={W - 40} y={H - 150} scale={0.9} rotate={145} />
      <HeartOrnament x={W / 2} y={48} scale={0.55} color="#b04b67" />
      <HeartOrnament x={W / 2} y={H - 48} scale={0.55} color="#b04b67" />
    </>
  ),
  "blush-petals": ({ W, H }) => (
    <>
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="26" fill="none" stroke="#e2b5bd" strokeWidth="1.6" />
      <Peony x={74} y={82} scale={0.7} tone="blush" />
      <Peony x={W - 74} y={H - 82} scale={0.7} tone="blush" rotate={120} />
      <Peony x={W - 88} y={76} scale={0.45} tone="cream" />
      <Peony x={88} y={H - 76} scale={0.45} tone="cream" />
      <Eucalyptus x={38} y={165} scale={0.9} rotate={-25} />
      <Eucalyptus x={W - 38} y={H - 165} scale={0.9} rotate={155} />
      <HeartOrnament x={W - 56} y={H - 56} scale={0.45} color="#d98fa4" />
      <HeartOrnament x={56} y={56} scale={0.45} color="#d98fa4" />
    </>
  ),
  "burgundy-garden": ({ W, H }) => (
    <>
      <path d={`M22 22 H${W - 22} V${H - 22} H22 Z`} fill="none" stroke="#d4a85a" strokeWidth="2" />
      <path d={`M34 34 H${W - 34} V${H - 34} H34 Z`} fill="none" stroke="#d4a85a" strokeWidth="0.8" />
      <Wreath cx={W / 2} cy={H / 2} r={Math.min(W, H) * 0.37} variant="love" />
      <Rose x={62} y={64} scale={0.62} tone="burgundy" />
      <Rose x={W - 62} y={H - 64} scale={0.62} tone="burgundy" rotate={180} />
      <Peony x={W - 64} y={64} scale={0.5} tone="blush" />
      <Peony x={64} y={H - 64} scale={0.5} tone="blush" />
      <BotanicalLeaf x={42} y={130} scale={0.8} rotate={-45} color="#5b7a5c" />
      <BotanicalLeaf x={W - 42} y={H - 130} scale={0.8} rotate={135} color="#5b7a5c" />
    </>
  ),
  "romantic-wreath": ({ W, H }) => (
    <>
      <circle cx={W / 2} cy={H / 2} r={Math.min(W, H) * 0.4} fill="none" stroke="#e4c5a9" strokeWidth="1.2" strokeDasharray="3 6" />
      <Wreath cx={W / 2} cy={H / 2} r={Math.min(W, H) * 0.36} variant="love" />
      <HeartOrnament x={W / 2} y={44} scale={0.7} color="#b04864" />
      <HeartOrnament x={W / 2} y={H - 44} scale={0.7} color="#b04864" />
      <Rose x={48} y={H - 62} scale={0.52} tone="rosegold" rotate={-25} />
      <Rose x={W - 48} y={62} scale={0.52} tone="rosegold" rotate={155} />
      <Sparkle x={70} y={70} scale={0.7} color="#e8c28b" />
      <Sparkle x={W - 70} y={H - 70} scale={0.7} color="#e8c28b" />
    </>
  ),

  // BIRTHDAY
  "garden-party": ({ W, H }) => (
    <>
      <rect x="18" y="18" width={W - 36} height={H - 36} rx="22" fill="none" stroke="#f0a6bd" strokeWidth="2" />
      <Peony x={76} y={78} scale={0.72} tone="blush" />
      <Peony x={W - 76} y={H - 78} scale={0.72} tone="coral" rotate={150} />
      <Sunflower x={W - 82} y={82} scale={0.6} />
      <Sunflower x={82} y={H - 82} scale={0.6} />
      <BotanicalLeaf x={42} y={158} scale={0.85} rotate={-35} color="#5d8f66" />
      <BotanicalLeaf x={W - 42} y={H - 158} scale={0.85} rotate={145} color="#5d8f66" />
      {[0, 1, 2, 3, 4, 5].map((i) => <Sparkle key={i} x={50 + i * 95} y={42 + (i % 2) * (H - 84)} scale={0.6} color="#f4b942" />)}
    </>
  ),
  "butterfly-bloom": ({ W, H }) => (
    <>
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="26" fill="none" stroke="#b9a7d9" strokeWidth="1.6" strokeDasharray="8 5" />
      <Peony x={70} y={90} scale={0.65} tone="lavender" />
      <Peony x={W - 70} y={H - 90} scale={0.65} tone="blush" />
      <Butterfly x={W - 92} y={92} scale={1.1} rotate={14} color="#e88ab0" />
      <Butterfly x={92} y={H - 92} scale={0.95} rotate={-16} color="#f0b24b" />
      <Eucalyptus x={38} y={160} scale={0.9} rotate={-20} />
      <Eucalyptus x={W - 38} y={H - 160} scale={0.9} rotate={160} />
    </>
  ),
  "confetti-florals": ({ W, H }) => (
    <>
      <rect x="18" y="18" width={W - 36} height={H - 36} rx="14" fill="none" stroke="#f3a26b" strokeWidth="2.2" />
      <Balloon x={70} y={72} scale={0.9} color="#f28aad" rotate={-12} />
      <Balloon x={W - 70} y={H - 84} scale={0.9} color="#7bc9c0" rotate={12} />
      <Peony x={W - 90} y={86} scale={0.58} tone="coral" />
      <Peony x={90} y={H - 86} scale={0.58} tone="cream" />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={40 + ((i * 73) % (W - 80))} y={40 + ((i * 109) % (H - 80))} width="9" height="5" rx="2" fill={["#f28aad", "#f5c04b", "#7bc9c0", "#a792e0"][i % 4]} transform={`rotate(${i * 35} ${40 + ((i * 73) % (W - 80))} ${40 + ((i * 109) % (H - 80))})`} />
      ))}
    </>
  ),
  "celebration-cake": ({ W, H }) => (
    <>
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="18" fill="none" stroke="#e9b87c" strokeWidth="2" />
      <rect x="28" y="28" width={W - 56} height={H - 56} rx="10" fill="none" stroke="#f3d7b6" strokeWidth="0.8" />
      <Cake x={W - 84} y={H - 82} scale={0.95} />
      <Balloon x={72} y={70} scale={0.8} color="#f4a261" rotate={-8} />
      <Balloon x={118} y={62} scale={0.68} color="#e9c46a" rotate={8} />
      <Peony x={74} y={H - 80} scale={0.6} tone="blush" />
      <Butterfly x={W - 74} y={80} scale={0.75} color="#e88ab0" />
      <Sparkle x={W / 2} y={44} scale={0.9} color="#f2b84b" />
    </>
  ),

  // FRIENDSHIP
  "sunflower-warmth": ({ W, H }) => (
    <>
      <rect x="18" y="18" width={W - 36} height={H - 36} rx="18" fill="none" stroke="#e3b85f" strokeWidth="1.8" />
      <Sunflower x={74} y={84} scale={0.78} rotate={-10} />
      <Sunflower x={W - 74} y={H - 84} scale={0.68} rotate={15} />
      <BotanicalLeaf x={42} y={160} scale={0.9} rotate={-35} color="#6d8f57" />
      <BotanicalLeaf x={W - 42} y={H - 160} scale={0.9} rotate={145} color="#6d8f57" />
      <Sparkle x={W - 70} y={70} scale={0.8} color="#f2cb6b" />
      <Sparkle x={70} y={H - 70} scale={0.8} color="#f2cb6b" />
    </>
  ),
  "wildflower-field": ({ W, H }) => (
    <>
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="26" fill="none" stroke="#9ec5b0" strokeWidth="1.5" />
      <path d={`M26 ${H - 60} Q ${W / 2} ${H - 110} ${W - 26} ${H - 60}`} fill="none" stroke="#8fb99f" strokeWidth="1.5" />
      <Peony x={70} y={H - 70} scale={0.55} tone="cream" />
      <Peony x={W - 70} y={H - 70} scale={0.55} tone="blush" />
      <Sunflower x={W - 76} y={80} scale={0.52} />
      <Lavender x={44} y={130} scale={0.85} rotate={-15} />
      <Lavender x={W - 44} y={H - 130} scale={0.85} rotate={165} />
      <Butterfly x={76} y={76} scale={0.7} color="#f2b35e" />
    </>
  ),
  "botanical-corners": ({ W, H }) => (
    <>
      <path d={`M18 90 V18 H90 M${W - 90} 18 H${W - 18} V90 M18 ${H - 90} V${H - 18} H90 M${W - 90} ${H - 18} H${W - 18} V${H - 90}`} fill="none" stroke="#5c8b76" strokeWidth="2.4" strokeLinecap="round" />
      <Eucalyptus x={44} y={92} scale={0.9} rotate={-18} />
      <Eucalyptus x={W - 44} y={H - 92} scale={0.9} rotate={162} />
      <BotanicalLeaf x={W - 44} y={92} scale={0.85} rotate={25} />
      <BotanicalLeaf x={44} y={H - 92} scale={0.85} rotate={205} />
      <Peony x={64} y={64} scale={0.45} tone="blush" />
      <Peony x={W - 64} y={H - 64} scale={0.45} tone="blush" />
    </>
  ),
  "watercolor-meadow": ({ W, H }) => (
    <>
      <rect x="20" y="20" width={W - 40} height={H - 40} rx="24" fill="none" stroke="#c6d9d1" strokeWidth="1.2" strokeDasharray="3 8" />
      <Peony x={74} y={H - 80} scale={0.64} tone="lavender" />
      <Peony x={W - 74} y={80} scale={0.64} tone="blush" />
      <Lavender x={W - 52} y={H - 64} scale={0.9} rotate={12} />
      <Lavender x={52} y={64} scale={0.9} rotate={192} />
      <Butterfly x={W - 94} y={H - 92} scale={0.75} color="#e79bb6" />
      <Sparkle x={70} y={H - 60} scale={0.7} color="#f5d58a" />
    </>
  ),

  // APPRECIATION
  "golden-laurel": ({ W, H }) => (
    <>
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="12" fill="none" stroke="#c8a156" strokeWidth="2.4" />
      <rect x="26" y="26" width={W - 52} height={H - 52} rx="8" fill="none" stroke="#dfc48a" strokeWidth="0.8" />
      <path d={`M${W / 2 - 70} ${H - 50} Q 40 ${H / 2} ${W / 2 - 70} 50`} fill="none" stroke="#b59048" strokeWidth="1.5" />
      <path d={`M${W / 2 + 70} ${H - 50} Q ${W - 40} ${H / 2} ${W / 2 + 70} 50`} fill="none" stroke="#b59048" strokeWidth="1.5" />
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i}>
          <ellipse cx={52 + i * 8} cy={80 + i * 45} rx="10" ry="4.5" fill="#b8954e" transform={`rotate(-35 ${52 + i * 8} ${80 + i * 45})`} />
          <ellipse cx={W - 52 - i * 8} cy={80 + i * 45} rx="10" ry="4.5" fill="#b8954e" transform={`rotate(35 ${W - 52 - i * 8} ${80 + i * 45})`} />
        </g>
      ))}
      <Sparkle x={W / 2} y={46} scale={1.1} />
      <Sparkle x={W / 2} y={H - 46} scale={1.1} />
    </>
  ),
  "lavender-grace": ({ W, H }) => (
    <>
      <rect x="18" y="18" width={W - 36} height={H - 36} rx="20" fill="none" stroke="#b9a8d1" strokeWidth="1.5" />
      <Lavender x={68} y={H - 58} scale={1.15} rotate={-10} />
      <Lavender x={W - 68} y={H - 58} scale={1.15} rotate={10} />
      <Lavender x={W - 68} y={58} scale={1} rotate={190} />
      <Lavender x={68} y={58} scale={1} rotate={170} />
      <Peony x={W / 2} y={52} scale={0.42} tone="lavender" />
      <Sparkle x={W / 2} y={H - 46} scale={0.9} color="#c8b6de" />
    </>
  ),
  "olive-branch": ({ W, H }) => (
    <>
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="16" fill="none" stroke="#96a886" strokeWidth="1.6" />
      <path d={`M32 ${H - 80} Q 120 ${H - 140} 200 ${H - 190}`} fill="none" stroke="#7a9168" strokeWidth="2" />
      <path d={`M${W - 32} 80 Q ${W - 120} 140 ${W - 200} 190`} fill="none" stroke="#7a9168" strokeWidth="2" />
      <Eucalyptus x={58} y={H - 72} scale={1} rotate={-25} />
      <Eucalyptus x={W - 58} y={72} scale={1} rotate={155} />
      <BotanicalLeaf x={W - 58} y={H - 72} scale={0.9} rotate={22} color="#7c9970" />
      <BotanicalLeaf x={58} y={72} scale={0.9} rotate={202} color="#7c9970" />
    </>
  ),
  "soft-bloom": ({ W, H }) => (
    <>
      <rect x="20" y="20" width={W - 40} height={H - 40} rx="28" fill="none" stroke="#e6d7c3" strokeWidth="1.6" />
      <Peony x={72} y={82} scale={0.62} tone="cream" />
      <Peony x={W - 72} y={H - 82} scale={0.62} tone="blush" />
      <Eucalyptus x={W - 48} y={96} scale={0.9} rotate={18} />
      <Eucalyptus x={48} y={H - 96} scale={0.9} rotate={198} />
      <Sparkle x={W / 2} y={46} scale={0.8} color="#e3c48b" />
      <Sparkle x={W / 2} y={H - 46} scale={0.8} color="#e3c48b" />
    </>
  ),

  // THANK YOU
  "peony-thanks": ({ W, H }) => (
    <>
      <rect x="18" y="18" width={W - 36} height={H - 36} rx="22" fill="none" stroke="#d9b9b8" strokeWidth="1.8" />
      <Peony x={76} y={78} scale={0.76} tone="blush" />
      <Peony x={W - 76} y={H - 78} scale={0.76} tone="cream" rotate={150} />
      <BotanicalLeaf x={40} y={155} scale={0.9} rotate={-30} color="#789a7a" />
      <BotanicalLeaf x={W - 40} y={H - 155} scale={0.9} rotate={150} color="#789a7a" />
      <Sparkle x={W - 68} y={68} scale={0.7} color="#e6c685" />
      <Sparkle x={68} y={H - 68} scale={0.7} color="#e6c685" />
    </>
  ),
  "eucalyptus-frame": ({ W, H }) => (
    <>
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="14" fill="none" stroke="#9cb8ac" strokeWidth="1.6" />
      <Eucalyptus x={50} y={H - 50} scale={1.2} rotate={-12} />
      <Eucalyptus x={W - 50} y={50} scale={1.2} rotate={168} />
      <Eucalyptus x={W - 50} y={H - 50} scale={1.1} rotate={12} />
      <Eucalyptus x={50} y={50} scale={1.1} rotate={192} />
    </>
  ),
  "pastel-garden": ({ W, H }) => (
    <>
      <rect x="18" y="18" width={W - 36} height={H - 36} rx="26" fill="none" stroke="#e3c8c2" strokeWidth="1.5" strokeDasharray="5 6" />
      <Peony x={72} y={H - 78} scale={0.6} tone="blush" />
      <Peony x={W - 72} y={80} scale={0.6} tone="lavender" />
      <Sunflower x={W - 78} y={H - 78} scale={0.48} />
      <Butterfly x={76} y={76} scale={0.75} color="#e8a3b8" />
      <Lavender x={48} y={140} scale={0.8} rotate={-15} />
    </>
  ),
  "golden-petals": ({ W, H }) => (
    <>
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="18" fill="none" stroke="#d9b768" strokeWidth="2" />
      <rect x="28" y="28" width={W - 56} height={H - 56} rx="10" fill="none" stroke="#ecd29a" strokeWidth="0.8" />
      <Poinsettia x={76} y={82} scale={0.55} tone="gold" />
      <Poinsettia x={W - 76} y={H - 82} scale={0.55} tone="ivory" rotate={140} />
      <Sparkle x={W / 2} y={48} scale={1} />
      <Sparkle x={W / 2} y={H - 48} scale={1} />
      <Peony x={W - 78} y={82} scale={0.45} tone="cream" />
      <Peony x={78} y={H - 82} scale={0.45} tone="cream" />
    </>
  ),

  // CONGRATULATIONS
  "starburst-bloom": ({ W, H }) => (
    <>
      <rect x="18" y="18" width={W - 36} height={H - 36} rx="16" fill="none" stroke="#d8a45c" strokeWidth="2" />
      <Firework x={84} y={84} scale={1} color="#f2c464" />
      <Firework x={W - 84} y={H - 84} scale={1} color="#f2c464" />
      <Peony x={W - 82} y={82} scale={0.58} tone="coral" />
      <Peony x={82} y={H - 82} scale={0.58} tone="blush" />
      {Array.from({ length: 8 }).map((_, i) => <Sparkle key={i} x={50 + i * 95} y={i % 2 ? H - 46 : 46} scale={0.7} color="#e9b84d" />)}
    </>
  ),
  "tropical-celebration": ({ W, H }) => (
    <>
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="22" fill="none" stroke="#3f9a8b" strokeWidth="1.8" />
      <path d={`M32 ${H - 90} Q 80 ${H - 160} 160 ${H - 180}`} fill="none" stroke="#2e7d70" strokeWidth="2" />
      <path d={`M${W - 32} 90 Q ${W - 80} 160 ${W - 160} 180`} fill="none" stroke="#2e7d70" strokeWidth="2" />
      <BotanicalLeaf x={56} y={H - 60} scale={1.25} rotate={-30} color="#2f8b78" />
      <BotanicalLeaf x={W - 56} y={60} scale={1.25} rotate={150} color="#2f8b78" />
      <Poinsettia x={W - 84} y={H - 84} scale={0.6} tone="gold" />
      <Poinsettia x={84} y={84} scale={0.6} tone="red" />
      <Sparkle x={W / 2} y={50} scale={0.9} color="#f2c464" />
    </>
  ),
  "confetti-garden": ({ W, H }) => (
    <>
      <rect x="18" y="18" width={W - 36} height={H - 36} rx="14" fill="none" stroke="#e6947b" strokeWidth="2" />
      <Peony x={72} y={80} scale={0.64} tone="coral" />
      <Peony x={W - 72} y={H - 80} scale={0.64} tone="blush" />
      <Balloon x={W - 78} y={72} scale={0.7} color="#7bc9c0" rotate={10} />
      <Balloon x={78} y={H - 78} scale={0.7} color="#f4c15d" rotate={-10} />
      {Array.from({ length: 14 }).map((_, i) => (
        <circle key={i} cx={44 + ((i * 67) % (W - 88))} cy={44 + ((i * 103) % (H - 88))} r={3 + (i % 3)} fill={["#f28aad", "#f5c04b", "#7bc9c0"][i % 3]} opacity="0.8" />
      ))}
    </>
  ),
  "laurel-triumph": ({ W, H }) => (
    <>
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="12" fill="none" stroke="#c9a44e" strokeWidth="2.6" />
      <rect x="28" y="28" width={W - 56} height={H - 56} rx="8" fill="none" stroke="#e8cf93" strokeWidth="0.8" />
      <GoldOrnament x={W / 2} y={56} scale={0.85} />
      <GoldOrnament x={W / 2} y={H - 56} scale={0.85} />
      <Eucalyptus x={60} y={H - 60} scale={1.1} rotate={-20} />
      <Eucalyptus x={W - 60} y={60} scale={1.1} rotate={160} />
      <BotanicalLeaf x={W - 60} y={H - 60} scale={1} rotate={20} color="#b2914e" />
      <BotanicalLeaf x={60} y={60} scale={1} rotate={200} color="#b2914e" />
    </>
  ),

  // CUSTOM
  "classic-ornament": ({ W, H }) => (
    <>
      <rect x="18" y="18" width={W - 36} height={H - 36} rx="18" fill="none" stroke="#d4a85a" strokeWidth="2" />
      <rect x="28" y="28" width={W - 56} height={H - 56} rx="12" fill="none" stroke="#c5d0dc" strokeWidth="0.8" />
      <Sparkle x={64} y={64} scale={1} />
      <Sparkle x={W - 64} y={64} scale={1} />
      <Sparkle x={64} y={H - 64} scale={1} />
      <Sparkle x={W - 64} y={H - 64} scale={1} />
      <Eucalyptus x={44} y={H - 80} scale={0.9} rotate={-18} />
      <Eucalyptus x={W - 44} y={80} scale={0.9} rotate={162} />
    </>
  ),
  "modern-floral": ({ W, H }) => (
    <>
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="24" fill="none" stroke="#d9c9df" strokeWidth="1.5" />
      <Peony x={74} y={82} scale={0.65} tone="lavender" />
      <Peony x={W - 74} y={H - 82} scale={0.65} tone="blush" />
      <Eucalyptus x={W - 48} y={88} scale={0.9} rotate={20} />
      <Eucalyptus x={48} y={H - 88} scale={0.9} rotate={200} />
    </>
  ),
  "festive-ribbon": ({ W, H }) => (
    <>
      <rect x="18" y="18" width={W - 36} height={H - 36} rx="16" fill="none" stroke="#1E5FFF" strokeWidth="2" />
      <path d={`M18 60 Q ${W / 2} 92 ${W - 18} 60`} fill="none" stroke="#1E5FFF" strokeWidth="1.2" opacity="0.5" />
      <path d={`M18 ${H - 60} Q ${W / 2} ${H - 92} ${W - 18} ${H - 60}`} fill="none" stroke="#1E5FFF" strokeWidth="1.2" opacity="0.5" />
      <HollySprig x={30} y={H - 60} scale={0.9} rotate={-10} />
      <HollySprig x={W - 30} y={60} scale={0.9} rotate={170} />
      <Sparkle x={W - 70} y={H - 70} scale={0.9} />
      <Sparkle x={70} y={70} scale={0.9} />
    </>
  ),
  "gentle-botanicals": ({ W, H }) => (
    <>
      <rect x="20" y="20" width={W - 40} height={H - 40} rx="22" fill="none" stroke="#c9d7cb" strokeWidth="1.4" strokeDasharray="5 6" />
      <BotanicalLeaf x={58} y={H - 55} scale={1.1} rotate={-20} color="#7da387" />
      <BotanicalLeaf x={W - 58} y={55} scale={1.1} rotate={160} color="#7da387" />
      <Peony x={72} y={72} scale={0.48} tone="cream" />
      <Peony x={W - 72} y={H - 72} scale={0.48} tone="blush" />
    </>
  ),
};

export function CardArtwork({ category: _category, cardDesign, animated = true, fit = "none" }) {
  const W = 640;
  const H = 900;
  const glowId = `cardGlow-${useId().replace(/:/g, "")}`;
  const render = ART_BY_DESIGN[cardDesign] || ART_BY_DESIGN["classic-ornament"];
  return (
    <svg className={`card-artwork ${animated ? "is-animated" : ""}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio={fit} aria-hidden="true">
      <defs>
        <radialGradient id={glowId} cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${glowId})`} />
      {render({ W, H })}
    </svg>
  );
}
