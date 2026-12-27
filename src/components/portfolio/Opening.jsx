import { useState } from "react";
import { useInView } from "../../hooks/useInView";
import { useSlideshow } from "../../hooks/useSlideshow";
import { Arrow, ArrowButton } from "../ui/Arrow";
import Crossfade from "../ui/Crossfade";

const LARGE = [
  { id: "09196", focus: "50% 60%" },
  { id: "02380", focus: "50% 45%" },
  { id: "04787", focus: "50% 20%" },
];
const SMALL = [
  { id: "08635", focus: "50% 30%" },
  { id: "02558", focus: "50% 30%" },
  { id: "06180", focus: "50% 40%" },
];

const two = (number) => String(number).padStart(2, "0");

// First screen of the portfolio page: title, small photo and large slider changing together.
export default function Opening() {
  const [ref, inView] = useInView();
  const [held, setHeld] = useState(false);
  const [index, move] = useSlideshow(LARGE.length, { running: inView && !held });

  return (
    <section
      ref={ref}
      aria-labelledby="portfolio-titre"
      className="mx-auto mb-[15vw] mt-[8vw] grid w-[89vw] grid-cols-[33%_60%] items-center justify-between tab:mb-[7vw] tab:mt-[4vw] tab:w-[min(76vw,1140px)] tab:grid-cols-[48%_43%]"
    >
      <div className="max-tab:contents">
        <div className="relative aspect-[.705] overflow-hidden bg-mist max-tab:mb-5 tab:mb-[clamp(20px,2vw,34px)] tab:w-[37%]">
          <Crossfade slides={SMALL} index={index} sizes="(min-width: 681px) 15vw, 33vw" eager />
        </div>
        <div className="max-tab:order-3 max-tab:col-span-2 max-tab:mt-[42px]">
          <p className="label !text-[clamp(10px,0.82vw,15px)] !tracking-[0.18em] text-taupe">
            Portfolio
          </p>
          <h1 id="portfolio-titre" className="folio-title my-[14px] tab:my-[18px]">
            <em>Photographies</em>
            <br />
            DE MARIAGE
            <br />
            <em>à</em> PARIS
          </h1>
          <p className="max-w-[31em] text-[clamp(15px,1.083vw,18px)] leading-[1.48] tracking-[-0.012em] text-[#201f1b] tab:w-[83%]">
            Un regard, un sourire, une larme, un éclat de rire, une étreinte&nbsp;: des moments qui
            ne se répètent qu’une fois. Je les capture naturellement, avec discrétion et attention.
          </p>
          <a
            href="#galerie"
            className="btn mt-[22px] !border-taupe !px-[21px] !py-[16px] !tracking-[0.18em] hover:!border-ink"
          >
            Voir les photographies
            <Arrow to="down" />
          </a>
        </div>
      </div>

      <div
        role="group"
        aria-roledescription="carrousel"
        aria-label="Photographies choisies"
        className="relative"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <div className="relative aspect-[.705] overflow-hidden bg-mist">
          <Crossfade slides={LARGE} index={index} sizes="(min-width: 681px) 33vw, 54vw" eager />
        </div>
        <div className="absolute right-0 top-full flex items-center">
          <ArrowButton to="left" width={19} label="Photo précédente" onClick={() => move(-1)} />
          <span className="font-label text-[11px] tracking-[0.15em]">
            {two(index + 1)} / {two(LARGE.length)}
          </span>
          <ArrowButton to="right" width={19} label="Photo suivante" onClick={() => move(1)} />
        </div>
      </div>
    </section>
  );
}
