/* Distinct color palettes for every greeting-card design.
   All values are self-contained so cards never depend on the surrounding site theme. */

export const CARD_PALETTES = {
  // CHRISTMAS
  "emerald-gold": {
    bg: "radial-gradient(ellipse at 20% 0%, rgba(255,244,214,.55), transparent 55%), radial-gradient(ellipse at 85% 95%, rgba(31,106,74,.22), transparent 60%), linear-gradient(160deg, #f7f2e3 0%, #e9efe4 48%, #f3ead8 100%)",
    ink: "#1d3b2c", inkSoft: "#4d6a57", accent: "#b88736", label: "#8c2634",
    panel: "rgba(255, 252, 244, 0.86)", panelBorder: "rgba(184, 135, 54, 0.38)",
    photoBorder: "#fffaf0", photoShadow: "rgba(29, 59, 44, 0.18)",
  },
  "forest-ivory": {
    bg: "radial-gradient(ellipse at 50% 0%, rgba(255,248,230,.4), transparent 60%), linear-gradient(165deg, #123a2c 0%, #1d513b 45%, #0e2c22 100%)",
    ink: "#fff8ea", inkSoft: "#d9e2d4", accent: "#e6c378", label: "#f0d18d",
    panel: "rgba(12, 40, 30, 0.72)", panelBorder: "rgba(230, 195, 120, 0.48)",
    photoBorder: "#e8d3a2", photoShadow: "rgba(0, 0, 0, 0.35)",
  },
  "crimson-gold": {
    bg: "radial-gradient(ellipse at 80% 5%, rgba(247,207,120,.32), transparent 55%), linear-gradient(155deg, #7c1a28 0%, #a02533 45%, #5c111d 100%)",
    ink: "#fff7e9", inkSoft: "#f0d8d4", accent: "#f0c86e", label: "#f6d993",
    panel: "rgba(88, 17, 27, 0.72)", panelBorder: "rgba(240, 200, 110, 0.5)",
    photoBorder: "#f3ddb0", photoShadow: "rgba(40, 5, 10, 0.35)",
  },
  "winter-frost": {
    bg: "radial-gradient(ellipse at 15% 15%, rgba(255,255,255,.9), transparent 55%), linear-gradient(165deg, #eaf2f1 0%, #d8e7e6 45%, #eef3ee 100%)",
    ink: "#1e3d39", inkSoft: "#4b6b66", accent: "#b79048", label: "#8c2634",
    panel: "rgba(255, 255, 255, 0.84)", panelBorder: "rgba(140, 168, 160, 0.45)",
    photoBorder: "#ffffff", photoShadow: "rgba(30, 61, 57, 0.16)",
  },

  // NEW YEAR
  "midnight-gold": {
    bg: "radial-gradient(ellipse at 50% 0%, rgba(212,175,92,.24), transparent 55%), radial-gradient(ellipse at 10% 90%, rgba(48,72,140,.4), transparent 60%), linear-gradient(160deg, #0b1630 0%, #16264b 50%, #080f22 100%)",
    ink: "#fdf6e6", inkSoft: "#d5cfc0", accent: "#e2bc67", label: "#f2d388",
    panel: "rgba(11, 22, 48, 0.68)", panelBorder: "rgba(226, 188, 103, 0.45)",
    photoBorder: "#e2bc67", photoShadow: "rgba(0, 0, 0, 0.4)",
  },
  "black-gold": {
    bg: "radial-gradient(ellipse at 85% 10%, rgba(226,188,103,.22), transparent 50%), linear-gradient(160deg, #171512 0%, #26221c 50%, #0d0c0a 100%)",
    ink: "#fff6e2", inkSoft: "#d6c9b0", accent: "#dfb65c", label: "#e9c87a",
    panel: "rgba(22, 20, 16, 0.72)", panelBorder: "rgba(223, 182, 92, 0.5)",
    photoBorder: "#dfb65c", photoShadow: "rgba(0, 0, 0, 0.45)",
  },
  "navy-starlight": {
    bg: "radial-gradient(circle at 20% 20%, rgba(246,219,141,.2), transparent 45%), radial-gradient(circle at 80% 80%, rgba(88,120,196,.3), transparent 55%), linear-gradient(170deg, #101d3b 0%, #1d2f5c 55%, #0c1630 100%)",
    ink: "#f9f4e8", inkSoft: "#cdd5e8", accent: "#e8c97a", label: "#f2d891",
    panel: "rgba(15, 27, 56, 0.7)", panelBorder: "rgba(232, 201, 122, 0.42)",
    photoBorder: "#e8c97a", photoShadow: "rgba(0, 0, 0, 0.38)",
  },
  "ivory-gold": {
    bg: "radial-gradient(ellipse at 25% 5%, rgba(242,217,150,.5), transparent 55%), linear-gradient(160deg, #fffcf2 0%, #f7eedc 55%, #fbf7ed 100%)",
    ink: "#2b2419", inkSoft: "#6c5d47", accent: "#b78a38", label: "#8f6c2c",
    panel: "rgba(255, 253, 247, 0.86)", panelBorder: "rgba(183, 138, 56, 0.42)",
    photoBorder: "#fffdf7", photoShadow: "rgba(43, 36, 25, 0.16)",
  },

  // LOVE & ROMANCE
  "burgundy-rose": {
    bg: "radial-gradient(ellipse at 15% 10%, rgba(240,192,198,.32), transparent 55%), linear-gradient(160deg, #5b1224 0%, #7c1b31 48%, #430c1a 100%)",
    ink: "#fff5f2", inkSoft: "#ecd2d3", accent: "#e2b39b", label: "#f0c7b4",
    panel: "rgba(67, 12, 26, 0.72)", panelBorder: "rgba(226, 179, 155, 0.45)",
    photoBorder: "#f1d6c8", photoShadow: "rgba(35, 4, 12, 0.38)",
  },
  "blush-ivory": {
    bg: "radial-gradient(ellipse at 85% 10%, rgba(246,206,216,.75), transparent 55%), radial-gradient(ellipse at 10% 90%, rgba(214,228,205,.5), transparent 55%), linear-gradient(160deg, #fff9f7 0%, #fbecef 55%, #fffaf6 100%)",
    ink: "#4d2434", inkSoft: "#8a6572", accent: "#c9869b", label: "#a85170",
    panel: "rgba(255, 251, 249, 0.86)", panelBorder: "rgba(201, 134, 155, 0.36)",
    photoBorder: "#fff", photoShadow: "rgba(77, 36, 52, 0.15)",
  },
  "wine-gold": {
    bg: "radial-gradient(ellipse at 80% 0%, rgba(228,190,120,.25), transparent 50%), linear-gradient(165deg, #3d0d1e 0%, #63182d 50%, #2c0915 100%)",
    ink: "#fdf3e8", inkSoft: "#e5cfd0", accent: "#e0b878", label: "#efd09a",
    panel: "rgba(45, 10, 22, 0.74)", panelBorder: "rgba(224, 184, 120, 0.46)",
    photoBorder: "#e5c58f", photoShadow: "rgba(20, 2, 8, 0.4)",
  },
  "rose-champagne": {
    bg: "radial-gradient(ellipse at 20% 0%, rgba(247,213,199,.75), transparent 55%), linear-gradient(160deg, #fff8f4 0%, #f8e9e4 50%, #fdf5f0 100%)",
    ink: "#472b2d", inkSoft: "#85686a", accent: "#c28b7c", label: "#9c4f5e",
    panel: "rgba(255, 251, 248, 0.86)", panelBorder: "rgba(194, 139, 124, 0.38)",
    photoBorder: "#fff", photoShadow: "rgba(71, 43, 45, 0.15)",
  },

  // BIRTHDAY
  "garden-cream": {
    bg: "radial-gradient(circle at 85% 10%, rgba(255,224,166,.65), transparent 50%), radial-gradient(circle at 10% 90%, rgba(246,194,210,.55), transparent 50%), linear-gradient(160deg, #fffbf2 0%, #fff1ee 55%, #fdfaf3 100%)",
    ink: "#3b2a36", inkSoft: "#7d6674", accent: "#e08a55", label: "#d45c82",
    panel: "rgba(255, 253, 248, 0.86)", panelBorder: "rgba(224, 138, 85, 0.34)",
    photoBorder: "#fff", photoShadow: "rgba(59, 42, 54, 0.15)",
  },
  "lilac-sky": {
    bg: "radial-gradient(circle at 15% 10%, rgba(228,213,250,.8), transparent 50%), radial-gradient(circle at 85% 90%, rgba(255,224,236,.7), transparent 50%), linear-gradient(160deg, #faf7ff 0%, #f2ecfb 55%, #fff8fb 100%)",
    ink: "#33284d", inkSoft: "#6d6389", accent: "#9a7cc7", label: "#c25f8c",
    panel: "rgba(253, 251, 255, 0.86)", panelBorder: "rgba(154, 124, 199, 0.34)",
    photoBorder: "#fff", photoShadow: "rgba(51, 40, 77, 0.14)",
  },
  "peach-confetti": {
    bg: "radial-gradient(circle at 20% 15%, rgba(255,211,138,.75), transparent 50%), radial-gradient(circle at 80% 85%, rgba(148,218,209,.55), transparent 50%), linear-gradient(160deg, #fff8ef 0%, #ffede4 55%, #fffaf5 100%)",
    ink: "#422c26", inkSoft: "#846b62", accent: "#e67c54", label: "#cf5a6a",
    panel: "rgba(255, 252, 247, 0.86)", panelBorder: "rgba(230, 124, 84, 0.34)",
    photoBorder: "#fff", photoShadow: "rgba(66, 44, 38, 0.15)",
  },
  "buttercream": {
    bg: "radial-gradient(circle at 80% 10%, rgba(255,224,150,.7), transparent 50%), radial-gradient(circle at 15% 90%, rgba(246,188,199,.5), transparent 50%), linear-gradient(160deg, #fffcf3 0%, #fef3e4 55%, #fffaf1 100%)",
    ink: "#3e3125", inkSoft: "#7e6a55", accent: "#d99b45", label: "#c96c4c",
    panel: "rgba(255, 253, 247, 0.86)", panelBorder: "rgba(217, 155, 69, 0.36)",
    photoBorder: "#fff", photoShadow: "rgba(62, 49, 37, 0.14)",
  },

  // FRIENDSHIP
  "sunflower-cream": {
    bg: "radial-gradient(circle at 15% 10%, rgba(255,221,124,.7), transparent 50%), radial-gradient(circle at 85% 90%, rgba(178,214,166,.5), transparent 50%), linear-gradient(160deg, #fffdf2 0%, #fbf4df 55%, #fffdf5 100%)",
    ink: "#383521", inkSoft: "#6f6a4e", accent: "#d99f2e", label: "#a66c20",
    panel: "rgba(255, 253, 246, 0.86)", panelBorder: "rgba(217, 159, 46, 0.36)",
    photoBorder: "#fff", photoShadow: "rgba(56, 53, 33, 0.15)",
  },
  "meadow-sage": {
    bg: "radial-gradient(circle at 85% 10%, rgba(218,234,208,.7), transparent 50%), linear-gradient(160deg, #f7fbf4 0%, #ebf3e7 55%, #f8fbf5 100%)",
    ink: "#253c2c", inkSoft: "#5a735e", accent: "#7a9b6c", label: "#4b7a54",
    panel: "rgba(252, 254, 250, 0.86)", panelBorder: "rgba(122, 155, 108, 0.38)",
    photoBorder: "#fff", photoShadow: "rgba(37, 60, 44, 0.14)",
  },
  "sage-ivory": {
    bg: "radial-gradient(circle at 20% 85%, rgba(180,209,192,.55), transparent 55%), linear-gradient(160deg, #fbfaf4 0%, #f1f5ef 55%, #fcfcf8 100%)",
    ink: "#24332c", inkSoft: "#607268", accent: "#6f9482", label: "#3f7058",
    panel: "rgba(255, 255, 252, 0.86)", panelBorder: "rgba(111, 148, 130, 0.36)",
    photoBorder: "#fff", photoShadow: "rgba(36, 51, 44, 0.14)",
  },
  "watercolor-mist": {
    bg: "radial-gradient(circle at 15% 15%, rgba(213,228,244,.75), transparent 50%), radial-gradient(circle at 85% 80%, rgba(239,210,226,.7), transparent 50%), linear-gradient(160deg, #f7fbff 0%, #f4f1f8 55%, #fcf9fc 100%)",
    ink: "#2c3447", inkSoft: "#667188", accent: "#8fa4c4", label: "#9c719c",
    panel: "rgba(253, 253, 255, 0.86)", panelBorder: "rgba(143, 164, 196, 0.38)",
    photoBorder: "#fff", photoShadow: "rgba(44, 52, 71, 0.14)",
  },

  // APPRECIATION
  "laurel-ivory": {
    bg: "radial-gradient(ellipse at 20% 5%, rgba(236,212,151,.55), transparent 55%), linear-gradient(160deg, #fffdf6 0%, #f7f0df 55%, #fffcf5 100%)",
    ink: "#2e2a1e", inkSoft: "#6d664e", accent: "#b08d43", label: "#8d6e2e",
    panel: "rgba(255, 253, 247, 0.88)", panelBorder: "rgba(176, 141, 67, 0.42)",
    photoBorder: "#fff", photoShadow: "rgba(46, 42, 30, 0.15)",
  },
  "lavender-mist": {
    bg: "radial-gradient(circle at 80% 10%, rgba(216,203,238,.75), transparent 50%), linear-gradient(160deg, #fbf9ff 0%, #f1edf9 55%, #fdfbff 100%)",
    ink: "#322b45", inkSoft: "#6b6383", accent: "#9b83bd", label: "#7d63a4",
    panel: "rgba(253, 252, 255, 0.86)", panelBorder: "rgba(155, 131, 189, 0.36)",
    photoBorder: "#fff", photoShadow: "rgba(50, 43, 69, 0.14)",
  },
  "olive-cream": {
    bg: "radial-gradient(circle at 15% 90%, rgba(203,216,184,.55), transparent 55%), linear-gradient(160deg, #fbfaf2 0%, #f2f3e7 55%, #fcfbf4 100%)",
    ink: "#2d3626", inkSoft: "#64705a", accent: "#83946a", label: "#5a7345",
    panel: "rgba(255, 255, 250, 0.86)", panelBorder: "rgba(131, 148, 106, 0.36)",
    photoBorder: "#fff", photoShadow: "rgba(45, 54, 38, 0.14)",
  },
  "warm-pearl": {
    bg: "radial-gradient(circle at 85% 15%, rgba(247,221,205,.6), transparent 50%), radial-gradient(circle at 10% 85%, rgba(226,232,222,.6), transparent 50%), linear-gradient(160deg, #fffdfb 0%, #f7f3ee 55%, #fffdfb 100%)",
    ink: "#33302c", inkSoft: "#716b63", accent: "#bfa58b", label: "#967964",
    panel: "rgba(255, 254, 252, 0.88)", panelBorder: "rgba(191, 165, 139, 0.36)",
    photoBorder: "#fff", photoShadow: "rgba(51, 48, 44, 0.14)",
  },

  // THANK YOU
  "peony-blush": {
    bg: "radial-gradient(circle at 15% 10%, rgba(246,206,213,.7), transparent 50%), linear-gradient(160deg, #fffaf9 0%, #f9eef0 55%, #fffcf9 100%)",
    ink: "#452b35", inkSoft: "#836a73", accent: "#cf94a3", label: "#a95f76",
    panel: "rgba(255, 252, 251, 0.86)", panelBorder: "rgba(207, 148, 163, 0.36)",
    photoBorder: "#fff", photoShadow: "rgba(69, 43, 53, 0.14)",
  },
  "eucalyptus-mist": {
    bg: "radial-gradient(circle at 85% 10%, rgba(196,220,210,.7), transparent 50%), linear-gradient(160deg, #f9fcfa 0%, #edf5f1 55%, #fbfdfb 100%)",
    ink: "#24372f", inkSoft: "#5e746a", accent: "#84a99a", label: "#4e8070",
    panel: "rgba(253, 255, 254, 0.86)", panelBorder: "rgba(132, 169, 154, 0.38)",
    photoBorder: "#fff", photoShadow: "rgba(36, 55, 47, 0.14)",
  },
  "pastel-cream": {
    bg: "radial-gradient(circle at 20% 15%, rgba(250,217,214,.65), transparent 50%), radial-gradient(circle at 85% 85%, rgba(216,232,224,.65), transparent 50%), linear-gradient(160deg, #fffbf7 0%, #faf0ec 55%, #fffcf8 100%)",
    ink: "#3c3032", inkSoft: "#79696b", accent: "#d5a59c", label: "#c1787e",
    panel: "rgba(255, 253, 250, 0.86)", panelBorder: "rgba(213, 165, 156, 0.36)",
    photoBorder: "#fff", photoShadow: "rgba(60, 48, 50, 0.14)",
  },
  "golden-ivory": {
    bg: "radial-gradient(circle at 50% 0%, rgba(242,215,148,.6), transparent 55%), linear-gradient(160deg, #fffdf4 0%, #f8f0dc 55%, #fffdf6 100%)",
    ink: "#332b1c", inkSoft: "#72644a", accent: "#c69f4c", label: "#9f7b32",
    panel: "rgba(255, 253, 247, 0.88)", panelBorder: "rgba(198, 159, 76, 0.42)",
    photoBorder: "#fff", photoShadow: "rgba(51, 43, 28, 0.15)",
  },

  // CONGRATULATIONS
  "champagne-burst": {
    bg: "radial-gradient(circle at 25% 10%, rgba(244,211,140,.6), transparent 50%), linear-gradient(160deg, #fffdf5 0%, #f9efd9 55%, #fffcf3 100%)",
    ink: "#2f291c", inkSoft: "#6d624b", accent: "#c99b42", label: "#a87626",
    panel: "rgba(255, 253, 247, 0.88)", panelBorder: "rgba(201, 155, 66, 0.42)",
    photoBorder: "#fff", photoShadow: "rgba(47, 41, 28, 0.15)",
  },
  "tropical-teal": {
    bg: "radial-gradient(circle at 85% 10%, rgba(152,218,204,.55), transparent 50%), linear-gradient(160deg, #f2fbf8 0%, #e1f2ec 55%, #f6fbf9 100%)",
    ink: "#183934", inkSoft: "#4e7169", accent: "#2e8b78", label: "#c26a3d",
    panel: "rgba(250, 254, 252, 0.86)", panelBorder: "rgba(46, 139, 120, 0.36)",
    photoBorder: "#fff", photoShadow: "rgba(24, 57, 52, 0.15)",
  },
  "coral-cream": {
    bg: "radial-gradient(circle at 15% 15%, rgba(250,198,180,.65), transparent 50%), radial-gradient(circle at 85% 85%, rgba(255,224,152,.6), transparent 50%), linear-gradient(160deg, #fffaf5 0%, #ffefe6 55%, #fffcf7 100%)",
    ink: "#422c28", inkSoft: "#82675f", accent: "#df8263", label: "#c65a47",
    panel: "rgba(255, 253, 249, 0.86)", panelBorder: "rgba(223, 130, 99, 0.36)",
    photoBorder: "#fff", photoShadow: "rgba(66, 44, 40, 0.15)",
  },
  "laurel-gold": {
    bg: "linear-gradient(160deg, #162b22 0%, #224133 50%, #0f1f18 100%)",
    ink: "#fdf7e7", inkSoft: "#d5dcc9", accent: "#dfba68", label: "#efd394",
    panel: "rgba(18, 38, 29, 0.74)", panelBorder: "rgba(223, 186, 104, 0.46)",
    photoBorder: "#e1c68b", photoShadow: "rgba(0, 0, 0, 0.35)",
  },

  // CUSTOM
  "classic-navy": {
    bg: "radial-gradient(ellipse at 20% 0%, rgba(230,210,160,.3), transparent 55%), linear-gradient(160deg, #10213c 0%, #1a3257 50%, #0b172b 100%)",
    ink: "#fdf8ec", inkSoft: "#cfd8e6", accent: "#dfba70", label: "#efd294",
    panel: "rgba(14, 30, 54, 0.72)", panelBorder: "rgba(223, 186, 112, 0.44)",
    photoBorder: "#dfba70", photoShadow: "rgba(0, 0, 0, 0.38)",
  },
  "modern-lilac": {
    bg: "radial-gradient(circle at 20% 10%, rgba(228,210,244,.7), transparent 50%), radial-gradient(circle at 85% 90%, rgba(246,211,220,.6), transparent 50%), linear-gradient(160deg, #fbf9ff 0%, #f3eef9 55%, #fdfbff 100%)",
    ink: "#312843", inkSoft: "#6d6380", accent: "#a285c4", label: "#9e679c",
    panel: "rgba(253, 252, 255, 0.86)", panelBorder: "rgba(162, 133, 196, 0.36)",
    photoBorder: "#fff", photoShadow: "rgba(49, 40, 67, 0.14)",
  },
  "azure-ribbon": {
    bg: "radial-gradient(circle at 85% 10%, rgba(190,218,255,.65), transparent 50%), linear-gradient(160deg, #f6faff 0%, #e9f1ff 55%, #fbfdff 100%)",
    ink: "#172c4d", inkSoft: "#536a8d", accent: "#3a72d6", label: "#1e5fff",
    panel: "rgba(252, 254, 255, 0.87)", panelBorder: "rgba(58, 114, 214, 0.32)",
    photoBorder: "#fff", photoShadow: "rgba(23, 44, 77, 0.14)",
  },
  "gentle-sage": {
    bg: "radial-gradient(circle at 15% 15%, rgba(214,228,214,.7), transparent 50%), linear-gradient(160deg, #fafcf8 0%, #f1f5ee 55%, #fcfdf9 100%)",
    ink: "#27352b", inkSoft: "#607164", accent: "#7d9d85", label: "#4f7b5d",
    panel: "rgba(255, 255, 253, 0.86)", panelBorder: "rgba(125, 157, 133, 0.36)",
    photoBorder: "#fff", photoShadow: "rgba(39, 53, 43, 0.14)",
  },
};

export function getCardPaletteVars(paletteId) {
  const p = CARD_PALETTES[paletteId] || CARD_PALETTES["classic-navy"];
  return {
    "--gc-bg": p.bg,
    "--gc-ink": p.ink,
    "--gc-ink-soft": p.inkSoft,
    "--gc-accent": p.accent,
    "--gc-label": p.label,
    "--gc-panel": p.panel,
    "--gc-panel-border": p.panelBorder,
    "--gc-photo-border": p.photoBorder,
    "--gc-photo-shadow": p.photoShadow,
  };
}
