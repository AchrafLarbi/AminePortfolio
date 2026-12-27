import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useMedia";

// Current slide + automatic change every "interval" ms while "running".
// "offset" delays the first change, so that two slideshows do not move together.
export function useSlideshow(count, { interval = 4000, offset = 0, running = true } = {}) {
  const [index, setIndex] = useState(0);
  const previous = useRef(null);
  const active = !useReducedMotion() && running && count > 1;

  useEffect(() => {
    if (!active) return undefined;
    const starting = previous.current === null || previous.current === index;
    previous.current = index;
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % count),
      starting ? interval + offset : interval,
    );
    return () => clearTimeout(timer);
  }, [active, index, count, interval, offset]);

  const move = useCallback((step) => setIndex((i) => (i + step + count) % count), [count]);
  return [index, move];
}
