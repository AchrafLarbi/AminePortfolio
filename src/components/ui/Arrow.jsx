/* eslint-disable react/prop-types */

const SMALL = {
  "up-right": "M2 12 12 2M3.5 2H12v8.5",
  "down-right": "M2 2l10 10M3.5 12H12V3.5",
  down: "M7 1v12M3 9l4 4 4-4",
  up: "M7 13V1M3 5l4-4 4 4",
};

// Small arrow placed after the text of a link or a button.
export function Arrow({ to = "up-right" }) {
  return (
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" aria-hidden="true">
      <path d={SMALL[to]} />
    </svg>
  );
}

// Long thin arrow of the photo sliders.
export function LongArrow({ to, width = 25 }) {
  return (
    <svg
      width={width}
      height={(width * 10) / 25}
      viewBox="0 0 25 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      aria-hidden="true"
      className={to === "left" ? "rotate-180" : undefined}
    >
      <path d="M0 5h24M19.5.8 24 5l-4.5 4.2" />
    </svg>
  );
}

export function ArrowButton({ to, label, width, className = "", ...props }) {
  return (
    <button type="button" aria-label={label} className={`arrow-btn ${className}`} {...props}>
      <LongArrow to={to} width={width} />
    </button>
  );
}
