/* eslint-disable react/prop-types */
import { useCallback, useEffect, useRef, useState } from "react";
import { getPhoto } from "../../data/photos";
import { useInView } from "../../hooks/useInView";
import { useReducedMotion } from "../../hooks/useMedia";
import { ArrowButton } from "../ui/Arrow";
import Photo from "../ui/Photo";

const MOMENTS = [
  { id: "09347", focus: "50% 70%" },
  { id: "02558", focus: "50% 30%" },
  { id: "04249", focus: "50% 50%" },
  { id: "08916", focus: "50% 75%" },
  { id: "08685", focus: "50% 20%" },
  { id: "02764", focus: "50% 30%" },
  { id: "00614", focus: "50% 20%" },
  { id: "09002", focus: "60% 80%" },
  { id: "02474", focus: "50% 50%" },
  { id: "06256", focus: "50% 50%" },
].filter(({ id }) => getPhoto(id));

// Row of tall photos that moves one step at a time, by itself or with the arrows.
export default function Rail({ onOpen }) {
  const rail = useRef(null);
  const [section, inView] = useInView({ threshold: 0.3 });
  const [held, setHeld] = useState(false);
  const reduced = useReducedMotion();

  const move = useCallback(
    (step) => {
      const element = rail.current;
      const [first, second] = element.querySelectorAll("button");
      const width = second.offsetLeft - first.offsetLeft;
      const end = element.scrollWidth - element.clientWidth;
      const from = element.scrollLeft;
      let to = from + step * width;
      if (step > 0 && from >= end - 3) to = 0;
      if (step < 0 && from <= 3) to = end;
      element.scrollTo({ left: to, behavior: reduced ? "auto" : "smooth" });
    },
    [reduced],
  );

  useEffect(() => {
    if (!inView || held || reduced) return undefined;
    const timer = setInterval(() => move(1), 4000);
    return () => clearInterval(timer);
  }, [inView, held, reduced, move]);

  return (
    <section
      ref={section}
      aria-labelledby="instants"
      className="mb-[6vw]"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onTouchStart={() => setHeld(true)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div ref={rail} className="rail">
        {MOMENTS.map(({ id, focus }) => (
          <button
            key={id}
            type="button"
            className="rail-photo"
            aria-label={`Agrandir : ${getPhoto(id).alt}`}
            onClick={() => onOpen(id)}
          >
            <Photo
              id={id}
              alt=""
              focus={focus}
              sizes="(min-width: 681px) 24vw, 68vw"
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-2 tab:mt-[clamp(22px,2.4vw,44px)] tab:gap-[clamp(28px,4vw,76px)]">
        <ArrowButton to="left" width={28} label="Photos précédentes" onClick={() => move(-1)} />
        <h2
          id="instants"
          className="folio-heading is-rail whitespace-nowrap text-[clamp(25px,7.3vw,34px)] tab:text-[clamp(34px,3.65vw,60px)]"
        >
          Instants <em>choisis</em>
        </h2>
        <ArrowButton to="right" width={28} label="Photos suivantes" onClick={() => move(1)} />
      </div>
    </section>
  );
}
