import { useState } from "react";
import Photo from "./Photo";

// Stack of photos fading into each other. A photo is only requested once the current one is there,
// and the previous one stays visible until the new one has finished loading.
export default function Crossfade({ slides, index, sizes, frameHeight, eager = false, className = "" }) {
  const [loaded, setLoaded] = useState([]);
  const [shown, setShown] = useState(0);
  if (shown !== index && loaded.includes(index)) setShown(index);

  const next = loaded.includes(index) ? (index + 1) % slides.length : index;

  return slides.map(({ id, focus }, i) => {
    if (i !== index && i !== next && i !== shown && !loaded.includes(i)) return null;
    return (
      <Photo
        key={id}
        id={id}
        focus={focus}
        sizes={sizes}
        frameHeight={frameHeight}
        eager={eager && i === 0}
        className={`fade-photo ${className}`}
        data-on={i === shown}
        aria-hidden={i !== shown}
        onLoad={() => setLoaded((list) => (list.includes(i) ? list : [...list, i]))}
      />
    );
  });
}
