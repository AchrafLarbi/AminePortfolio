/* eslint-disable react/prop-types */
import { useState } from "react";
import { Link } from "react-router-dom";
import { useInView } from "../hooks/useInView";
import { useMedia } from "../hooks/useMedia";
import { useSlideshow } from "../hooks/useSlideshow";
import { Arrow, ArrowButton } from "./ui/Arrow";
import Crossfade from "./ui/Crossfade";

// The best photos only. "focus" is the part of the photo that must stay visible when it is
// cropped; "narrow" replaces it on phones and tablets, where the frames are tall.
const LEFT = [
  { id: "04787", focus: "50% 30%" },
  { id: "02474", focus: "50% 30%" },
  { id: "08127", focus: "42% 50%", narrow: "37% 50%" },
  { id: "06256", focus: "50% 32%" },
  { id: "04060", focus: "75% 50%", narrow: "47% 50%" },
];
const RIGHT = [
  { id: "00629", focus: "68% 50%" },
  { id: "06254", focus: "25% 30%", narrow: "53% 50%" },
  { id: "04442", focus: "50% 30%", narrow: "70% 50%" },
  { id: "02558", focus: "50% 24%" },
  { id: "06666", focus: "50% 32%" },
];
const forNarrow = (slides) => slides.map(({ id, focus, narrow }) => ({ id, focus: narrow ?? focus }));
const LEFT_TABLET = forNarrow(LEFT);
const RIGHT_TABLET = forNarrow(RIGHT);
const PHONE = LEFT_TABLET.flatMap((slide, i) => [slide, RIGHT_TABLET[i]]);

// Same height as .hero in index.css.
const HERO_HEIGHT = "max(440px, min(156vw, 100vh - 62px))";

const INTRO = [
  { id: "09226", focus: "50% 70%" },
  { id: "06579", focus: "50% 40%" },
  { id: "02380", focus: "50% 60%" },
];

function HeroSlides({ slides, interval, offset, running, sizes }) {
  const [index] = useSlideshow(slides.length, { interval, offset, running });
  return (
    <div className="relative overflow-hidden">
      <Crossfade
        slides={slides}
        index={index}
        sizes={sizes}
        frameHeight={HERO_HEIGHT}
        eager
        className="is-hero"
      />
    </div>
  );
}

function Hero() {
  const wide = useMedia("(min-width: 681px)");
  const desktop = useMedia("(min-width: 981px)");
  const [ref, inView] = useInView();
  const [paused, setPaused] = useState(false);
  const running = inView && !paused;

  return (
    <section
      id="acceuil"
      ref={ref}
      tabIndex={-1}
      aria-label="Accueil"
      className="hero relative grid bg-bark text-center text-white tab:grid-cols-2"
    >
      {wide ? (
        <>
          <HeroSlides slides={desktop ? LEFT : LEFT_TABLET} interval={6000} running={running} sizes="50vw" />
          <HeroSlides
            slides={desktop ? RIGHT : RIGHT_TABLET}
            interval={6000}
            offset={3000}
            running={running}
            sizes="50vw"
          />
        </>
      ) : (
        <HeroSlides slides={PHONE} interval={4000} running={running} sizes="100vw" />
      )}

      <div className="hero-veil pointer-events-none absolute inset-0" />

      <div className="pointer-events-none absolute inset-x-0 bottom-[16%] tab:bottom-auto tab:top-1/2 tab:-translate-y-1/2">
        <h1 className="hero-title">
          Mariages <em>à Paris</em>
        </h1>
        <p className="hero-label">Paris et ailleurs</p>
      </div>
      <Link
        to="/portfolio"
        className="hero-link"
      >
        Découvrir les reportages
      </Link>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        className="reveal-on-focus absolute bottom-4 right-4 bg-ink p-3 text-sm"
      >
        {paused ? "Relancer le diaporama" : "Mettre le diaporama en pause"}
      </button>
    </section>
  );
}

function IntroSlider() {
  const [ref, inView] = useInView();
  const [held, setHeld] = useState(false);
  const [index, move] = useSlideshow(INTRO.length, { running: inView && !held });

  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="carrousel"
      aria-label="Trois photographies de couples"
      className="relative mt-[30px] aspect-[4/5] overflow-hidden bg-bark tab:mt-0 tab:aspect-[3/4]"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <Crossfade slides={INTRO} index={index} sizes="(min-width: 681px) 38vw, 86vw" />
      <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-[#14110c60] to-transparent px-3 pb-[6px] pt-[18px] text-white">
        <ArrowButton to="left" label="Photo précédente" onClick={() => move(-1)} />
        <ArrowButton to="right" label="Photo suivante" onClick={() => move(1)} />
      </div>
    </div>
  );
}

export default function AcceuilPage() {
  return (
    <>
      <Hero />

      <p className="signature px-[3vw] text-center">
        Une photographie naturelle,
        <br />
        discrète et élégante.
      </p>

      <section className="mx-auto w-[86vw] pb-[34px] pt-[46px] tab:grid tab:w-lead tab:grid-cols-[1.39fr_1fr] tab:items-center tab:gap-[5%] tab:pb-20 tab:pt-[clamp(46px,6.1vw,110px)] desk:gap-[7.5%] desk:pb-[max(72px,4vw)]">
        <div className="tab:self-start tab:pt-[calc(clamp(12px,1.4vw,24px)+16px)]">
          <h2 className="title title-lead mb-[23px] tab:mb-[9px] desk:mb-[14px]">
            Pour vos moments,
            <em className="block">vos émotions</em>
          </h2>
          <p className="text">
            Votre mariage est rempli de moments qui ne se répètent qu’une fois&nbsp;: un regard, un
            sourire, une larme, un éclat de rire, une étreinte.
          </p>
          <p className="text">
            Je les capture naturellement, avec discrétion et attention, pour créer des images
            élégantes et authentiques qui vous permettront de revivre votre journée encore et
            encore.
          </p>
          <Link to="/#a-propos" className="text-link mt-6">
            Découvrir mon approche
            <Arrow to="down-right" />
          </Link>
        </div>
        <IntroSlider />
      </section>
    </>
  );
}
