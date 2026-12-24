/* 4 distinct, handcrafted card designs per category.
   Each entry defines its own illustration composition, palette and optional effects. */

export const CARD_DESIGNS = {
  christmas: [
    { id: "poinsettia-gold", name: "Poinsettia & Gold", palette: "emerald-gold", effects: ["lights", "snow", "glow"] },
    { id: "winter-wreath", name: "Winter Wreath", palette: "forest-ivory", effects: ["snow", "glow"] },
    { id: "holly-lights", name: "Holly & Lights", palette: "crimson-gold", effects: ["lights", "snow", "glow"] },
    { id: "snowy-pine", name: "Snowy Pine", palette: "winter-frost", effects: ["snow", "glow"] },
  ],
  newyear: [
    { id: "midnight-fireworks", name: "Midnight Fireworks", palette: "midnight-gold", effects: ["firework", "stars", "glow"] },
    { id: "golden-bloom", name: "Golden Bloom", palette: "ivory-gold", effects: ["stars", "glow"] },
    { id: "starlit-celebration", name: "Starlit Celebration", palette: "navy-starlight", effects: ["firework", "stars"] },
    { id: "ribbon-countdown", name: "Ribbon Countdown", palette: "black-gold", effects: ["firework", "stars", "glow"] },
  ],
  love: [
    { id: "rose-frame", name: "Rose Frame", palette: "burgundy-rose", effects: ["petals", "glow"] },
    { id: "blush-petals", name: "Blush Petals", palette: "blush-ivory", effects: ["petals"] },
    { id: "burgundy-garden", name: "Burgundy Garden", palette: "wine-gold", effects: ["petals", "glow"] },
    { id: "romantic-wreath", name: "Romantic Wreath", palette: "rose-champagne", effects: ["petals"] },
  ],
  birthday: [
    { id: "garden-party", name: "Garden Party", palette: "garden-cream", effects: ["petals", "confetti"] },
    { id: "butterfly-bloom", name: "Butterfly Bloom", palette: "lilac-sky", effects: ["petals", "glow"] },
    { id: "confetti-florals", name: "Confetti Florals", palette: "peach-confetti", effects: ["confetti", "petals"] },
    { id: "celebration-cake", name: "Celebration Cake", palette: "buttercream", effects: ["confetti", "glow"] },
  ],
  friendship: [
    { id: "sunflower-warmth", name: "Sunflower Warmth", palette: "sunflower-cream", effects: ["leaves", "glow"] },
    { id: "wildflower-field", name: "Wildflower Field", palette: "meadow-sage", effects: ["petals", "leaves"] },
    { id: "botanical-corners", name: "Botanical Corners", palette: "sage-ivory", effects: ["leaves"] },
    { id: "watercolor-meadow", name: "Watercolor Meadow", palette: "watercolor-mist", effects: ["petals", "glow"] },
  ],
  appreciation: [
    { id: "golden-laurel", name: "Golden Laurel", palette: "laurel-ivory", effects: ["stars", "glow"] },
    { id: "lavender-grace", name: "Lavender Grace", palette: "lavender-mist", effects: ["petals", "glow"] },
    { id: "olive-branch", name: "Olive Branch", palette: "olive-cream", effects: ["leaves"] },
    { id: "soft-bloom", name: "Soft Bloom", palette: "warm-pearl", effects: ["glow", "petals"] },
  ],
  thankyou: [
    { id: "peony-thanks", name: "Peony Thanks", palette: "peony-blush", effects: ["petals"] },
    { id: "eucalyptus-frame", name: "Eucalyptus Frame", palette: "eucalyptus-mist", effects: ["leaves"] },
    { id: "pastel-garden", name: "Pastel Garden", palette: "pastel-cream", effects: ["petals", "glow"] },
    { id: "golden-petals", name: "Golden Petals", palette: "golden-ivory", effects: ["petals", "stars"] },
  ],
  congratulations: [
    { id: "starburst-bloom", name: "Starburst Bloom", palette: "champagne-burst", effects: ["firework", "confetti"] },
    { id: "tropical-celebration", name: "Tropical Celebration", palette: "tropical-teal", effects: ["leaves", "glow"] },
    { id: "confetti-garden", name: "Confetti Garden", palette: "coral-cream", effects: ["confetti", "petals"] },
    { id: "laurel-triumph", name: "Laurel Triumph", palette: "laurel-gold", effects: ["stars", "firework"] },
  ],
  custom: [
    { id: "classic-ornament", name: "Classic Ornament", palette: "classic-navy", effects: ["stars", "glow"] },
    { id: "modern-floral", name: "Modern Floral", palette: "modern-lilac", effects: ["petals", "glow"] },
    { id: "festive-ribbon", name: "Festive Ribbon", palette: "azure-ribbon", effects: ["confetti", "glow"] },
    { id: "gentle-botanicals", name: "Gentle Botanicals", palette: "gentle-sage", effects: ["leaves"] },
  ],
};

export function getCardDesigns(category) {
  return CARD_DESIGNS[category] || CARD_DESIGNS.custom;
}

export function getDefaultCardDesign(category) {
  return getCardDesigns(category)[0]?.id || "classic-ornament";
}

export function isValidCardDesign(category, designId) {
  return getCardDesigns(category).some((d) => d.id === designId);
}

export function getDesignMeta(category, designId) {
  return getCardDesigns(category).find((d) => d.id === designId) || getCardDesigns(category)[0];
}

export const ALL_CARD_DESIGN_IDS = Object.values(CARD_DESIGNS).flat().map((d) => d.id);
