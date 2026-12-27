// Opening screen of the home page: the best photos only. "focus" is the part of the photo that
// must stay visible when it is cropped; "narrow" replaces it on phones and tablets, where the
// frames are tall. The first photo of each side is requested before everything else (vite.config.js).
export const LEFT = [
  { id: "04787", focus: "50% 30%" },
  { id: "02474", focus: "50% 30%" },
  { id: "08127", focus: "42% 50%", narrow: "37% 50%" },
  { id: "06256", focus: "50% 32%" },
  { id: "04060", focus: "75% 50%", narrow: "47% 50%" },
];
export const RIGHT = [
  { id: "00629", focus: "68% 50%" },
  { id: "06254", focus: "25% 30%", narrow: "53% 50%" },
  { id: "04442", focus: "50% 30%", narrow: "70% 50%" },
  { id: "02558", focus: "50% 24%" },
  { id: "06666", focus: "50% 32%" },
];

// Same height as .hero in index.css.
export const HERO_HEIGHT = "max(440px, min(156vw, 100vh - 62px))";

// Width at which a photo is drawn, for the "sizes" attribute.
// "frameHeight" is for a photo cropped in a tall frame: it is then drawn wider than the frame.
// Phones with very dense screens get 2 dots per pixel instead of 3: the eye sees no difference
// and the photo weighs half as much.
export function drawnSizes(sizes, { width, height }, frameHeight) {
  const drawn = frameHeight
    ? `max(${sizes}, calc(${frameHeight} * ${(width / height).toFixed(3)}))`
    : sizes;
  const phone = frameHeight ? drawn : drawn.split(", ").at(-1);
  return `(max-width: 680px) and (min-resolution: 2.5dppx) calc(0.65 * ${phone}), ${drawn}`;
}
