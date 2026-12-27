import { useState } from "react";
import { words } from "../data/site";
import { useInView } from "../hooks/useInView";
import { useReducedMotion } from "../hooks/useMedia";
import { useSlideshow } from "../hooks/useSlideshow";
import { ArrowButton } from "./ui/Arrow";
import Photo from "./ui/Photo";

// Dark band with short texts one after the other. The texts are in src/data/site.js.
export default function Quote() {
  const [ref, inView] = useInView();
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [index, move] = useSlideshow(words.length, {
    interval: 6000,
    running: inView && !paused,
  });

  return (
    <section
      ref={ref}
      aria-roledescription="carrousel"
      aria-labelledby="ma-vision"
      className="bg-night text-white"
    >
      <div className="mx-auto grid gap-[23px] px-[6vw] pb-[23px] pt-8 tab:w-lead tab:grid-cols-[1.72fr_1fr] tab:items-center tab:gap-[clamp(32px,4vw,77px)] tab:px-0 tab:py-[clamp(36px,3vw,56px)]">
        <div className="max-tab:order-2">
          <h2
            id="ma-vision"
            className="mb-4 font-label text-[10px] uppercase leading-[1.4] tracking-[0.16em]"
          >
            Ma vision
          </h2>

          {/* All the texts share one grid cell, so the band keeps the same height. */}
          <div className="grid" aria-live={paused || reduced ? "polite" : "off"}>
            {words.map(({ text, accent, author }, i) => {
              const [before, after] = accent ? text.split(accent) : [text, ""];
              const current = i === index;
              return (
                <figure
                  key={text}
                  className={`col-start-1 row-start-1 ${current ? "quote-in" : "invisible"}`}
                >
                  <blockquote className="quote">
                    {before}
                    {accent && <em>{accent}</em>}
                    {after}
                  </blockquote>
                  {author && (
                    <figcaption className="mt-4 font-garamond text-lg italic">{author}</figcaption>
                  )}
                </figure>
              );
            })}
          </div>

          <div className="-ml-[7px] mt-6 flex items-center tab:mt-9">
            <ArrowButton to="left" width={29} label="Texte précédent" onClick={() => move(-1)} />
            {!reduced && (
              <button
                type="button"
                className="arrow-btn"
                onClick={() => setPaused((value) => !value)}
                aria-label={paused ? "Relancer le défilement" : "Mettre le défilement en pause"}
              >
                <svg width="10" height="12" viewBox="0 0 10 12" stroke="currentColor" fill="none" aria-hidden="true">
                  <path d={paused ? "M1.5 1v10l7.5-5z" : "M2 .5v11M8 .5v11"} strokeWidth="1.2" />
                </svg>
              </button>
            )}
            <ArrowButton to="right" width={29} label="Texte suivant" onClick={() => move(1)} />
          </div>
        </div>

        <Photo
          key={words[index].photo}
          id={words[index].photo}
          sizes="(min-width: 681px) 860px, 480px"
          className="mx-auto aspect-[.77] w-[206px] object-cover tab:w-full"
        />
      </div>
    </section>
  );
}
