/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { photos } from "../data/photos";
import { useMedia } from "../hooks/useMedia";
import Photo from "./ui/Photo";

const FIRST = 12;

// Shares the photos between two columns, always adding to the shorter one.
// The second column starts a little lower, as in the staggered layout.
function split(list, columns) {
  const result = Array.from({ length: columns }, (_, i) => ({ height: i * 0.2, items: [] }));
  list.forEach((photo) => {
    const column = result.reduce((a, b) => (b.height < a.height ? b : a));
    column.items.push(photo);
    column.height += (photo.height ?? 3) / (photo.width ?? 2) + 0.14;
  });
  return result.map(({ items }) => items);
}

export default function Galerie({ onOpen }) {
  const wide = useMedia("(min-width: 681px)");
  const [all, setAll] = useState(false);
  const grid = useRef(null);
  const visible = all ? photos : photos.slice(0, FIRST);

  // The button disappears once used: move the keyboard focus to the first new photo.
  useEffect(() => {
    if (all) {
      grid.current
        .querySelector(`[data-photo="${photos[FIRST]?.id}"]`)
        ?.focus({ preventScroll: true });
    }
  }, [all]);

  return (
    <section
      id="galerie"
      tabIndex={-1}
      aria-labelledby="galerie-titre"
      className="mx-auto w-[84vw] pb-[42px] tab:w-[min(65vw,920px)] tab:pb-[clamp(56px,6vw,90px)]"
    >
      <h2
        id="galerie-titre"
        className="folio-heading pb-[39px] pt-[51px] text-center text-[min(36px,11vw)] tab:pb-[3vw] tab:pt-0 tab:text-[clamp(36px,3.8vw,60px)]"
      >
        Portfolio de <em>mariage</em>
      </h2>

      <div ref={grid} className="flex flex-col tab:flex-row tab:items-start tab:gap-[8%]">
        {split(visible, wide ? 2 : 1).map((column, i) => (
          <div
            key={i}
            className={`grid min-w-0 flex-1 gap-[clamp(42px,4vw,70px)] ${
              i === 1 ? "tab:mt-[min(6vw,92px)]" : ""
            }`}
          >
            {column.map(({ id, alt }) => (
              <button
                key={id}
                type="button"
                data-photo={id}
                onClick={() => onOpen(id)}
                aria-label={`Agrandir : ${alt}`}
                className="grid-photo block w-full cursor-zoom-in overflow-hidden"
              >
                <Photo
                  id={id}
                  alt=""
                  sizes="(min-width: 981px) 424px, (min-width: 681px) 37vw, 84vw"
                  className="h-auto w-full"
                />
              </button>
            ))}
          </div>
        ))}
      </div>

      {!all && photos.length > FIRST && (
        <p className="mt-[clamp(42px,4vw,70px)] text-center">
          <button type="button" className="btn" onClick={() => setAll(true)}>
            Voir les {photos.length - FIRST} autres photographies
          </button>
        </p>
      )}
    </section>
  );
}
