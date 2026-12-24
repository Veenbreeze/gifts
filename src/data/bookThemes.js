import { getDesignMeta } from "./cardDesigns.js";
import { CARD_PALETTES } from "./cardPalettes.js";

const CATEGORY_COVER = {
  christmas: {
    coverBg: "radial-gradient(ellipse at 22% 8%, rgba(255,235,190,.22), transparent 50%), radial-gradient(ellipse at 85% 92%, rgba(0,0,0,.32), transparent 55%), linear-gradient(155deg, #174736 0%, #0e3326 52%, #092219 100%)",
    foil: "#e8c67a", foilDark: "#9b7231", coverInk: "#fff6df",
    paperBg: "linear-gradient(160deg, #fdfaf1 0%, #f6efdf 55%, #fbf7ec 100%)",
    endpaper: "linear-gradient(155deg, #123c2c, #0b281e)",
    effects: ["snow", "lights", "glow"],
    displayFont: "'Cormorant Garamond', Georgia, serif",
  },
  newyear: {
    coverBg: "radial-gradient(ellipse at 50% 0%, rgba(232,195,110,.28), transparent 55%), linear-gradient(155deg, #0d1935 0%, #15254a 50%, #070e20 100%)",
    foil: "#f0cd7b", foilDark: "#a77e34", coverInk: "#fff7e4",
    paperBg: "linear-gradient(160deg, #fffdf6 0%, #f7f0e0 55%, #fffcf2 100%)",
    endpaper: "linear-gradient(155deg, #122347, #080f22)",
    effects: ["firework", "stars", "glow"],
    displayFont: "'Cormorant Garamond', Georgia, serif",
  },
  love: {
    coverBg: "radial-gradient(ellipse at 18% 12%, rgba(242,182,190,.24), transparent 55%), linear-gradient(155deg, #691729 0%, #4e1020 52%, #330914 100%)",
    foil: "#e8b8a6", foilDark: "#a5675c", coverInk: "#fff3ee",
    paperBg: "linear-gradient(160deg, #fffaf8 0%, #faf0ec 55%, #fffcf9 100%)",
    endpaper: "linear-gradient(155deg, #621527, #3d0c19)",
    effects: ["petals", "glow"],
    displayFont: "'DM Serif Display', Georgia, serif",
  },
  birthday: {
    coverBg: "radial-gradient(ellipse at 20% 8%, rgba(255,224,150,.35), transparent 50%), radial-gradient(ellipse at 85% 90%, rgba(242,150,182,.3), transparent 55%), linear-gradient(155deg, #d76d88 0%, #c35675 50%, #a83f5f 100%)",
    foil: "#f7dc9a", foilDark: "#b58944", coverInk: "#fff9f1",
    paperBg: "linear-gradient(160deg, #fffdf6 0%, #fff5ec 55%, #fffcf5 100%)",
    endpaper: "linear-gradient(155deg, #d46b87, #a94060)",
    effects: ["confetti", "petals", "glow"],
    displayFont: "'Fredoka', system-ui, sans-serif",
  },
  friendship: {
    coverBg: "radial-gradient(ellipse at 20% 10%, rgba(255,232,168,.28), transparent 50%), linear-gradient(155deg, #4b7a5e 0%, #3b654c 52%, #284a36 100%)",
    foil: "#eccf8d", foilDark: "#9c7b3e", coverInk: "#fdfbf0",
    paperBg: "linear-gradient(160deg, #fdfcf5 0%, #f4f5ea 55%, #fcfcf7 100%)",
    endpaper: "linear-gradient(155deg, #4d7d61, #2b4d38)",
    effects: ["leaves", "glow"],
    displayFont: "'Fredoka', system-ui, sans-serif",
  },
  appreciation: {
    coverBg: "radial-gradient(ellipse at 80% 10%, rgba(216,196,240,.28), transparent 50%), linear-gradient(155deg, #4b4070 0%, #3a3059 52%, #26203d 100%)",
    foil: "#e8cf94", foilDark: "#9a7c44", coverInk: "#fdf9f2",
    paperBg: "linear-gradient(160deg, #fffdf9 0%, #f6f2ec 55%, #fffcf7 100%)",
    endpaper: "linear-gradient(155deg, #4d4272, #28213f)",
    effects: ["stars", "glow"],
    displayFont: "'Cormorant Garamond', Georgia, serif",
  },
  thankyou: {
    coverBg: "radial-gradient(ellipse at 20% 10%, rgba(244,205,212,.3), transparent 50%), linear-gradient(155deg, #8a5b68 0%, #714854 52%, #52333d 100%)",
    foil: "#f1d5a0", foilDark: "#a27f4a", coverInk: "#fff8f4",
    paperBg: "linear-gradient(160deg, #fffcf9 0%, #f8f1ee 55%, #fffdf9 100%)",
    endpaper: "linear-gradient(155deg, #8b5c6a, #52333d)",
    effects: ["petals", "glow"],
    displayFont: "'DM Serif Display', Georgia, serif",
  },
  congratulations: {
    coverBg: "radial-gradient(ellipse at 80% 10%, rgba(236,203,132,.28), transparent 50%), linear-gradient(155deg, #1d4237 0%, #143229 52%, #0b211a 100%)",
    foil: "#f0d08a", foilDark: "#a47e3c", coverInk: "#fff9e9",
    paperBg: "linear-gradient(160deg, #fffdf6 0%, #f8f1e2 55%, #fffcf4 100%)",
    endpaper: "linear-gradient(155deg, #1e4439, #0c221b)",
    effects: ["firework", "stars", "confetti"],
    displayFont: "'Cormorant Garamond', Georgia, serif",
  },
  custom: {
    coverBg: "radial-gradient(ellipse at 20% 8%, rgba(232,205,145,.22), transparent 50%), linear-gradient(155deg, #162c4e 0%, #10213b 52%, #0a1628 100%)",
    foil: "#e9c983", foilDark: "#9d7838", coverInk: "#fff8e9",
    paperBg: "linear-gradient(160deg, #fffdf9 0%, #f6f2e9 55%, #fffcf7 100%)",
    endpaper: "linear-gradient(155deg, #183153, #0b172a)",
    effects: ["stars", "glow"],
    displayFont: "'Cormorant Garamond', Georgia, serif",
  },
};

export function getBookTheme(category, cardDesign) {
  const meta = getDesignMeta(category, cardDesign);
  const palette = CARD_PALETTES[meta.palette] || CARD_PALETTES["classic-navy"];
  const cover = CATEGORY_COVER[category] || CATEGORY_COVER.custom;
  return {
    ...cover,
    effects: meta.effects || cover.effects,
    palette,
    label: palette.label,
    accent: palette.accent,
    ink: "#2e241c",
    inkSoft: "#6d5d4c",
    cardDesign: meta.id,
  };
}
