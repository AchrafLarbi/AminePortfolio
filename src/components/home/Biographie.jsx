import { Link } from "react-router-dom";
import portrait from "../../assets/portrait/amine-studio.webp";
import { contactLink } from "../../data/site";
import { Arrow } from "../ui/Arrow";

export default function Biographie() {
  return (
    <section
      id="a-propos"
      tabIndex={-1}
      aria-labelledby="amine"
      className="mx-auto grid w-[86vw] gap-[10vw] py-[15vw] tab:w-lead tab:grid-cols-[333fr_433fr] tab:items-center tab:gap-[8vw] tab:py-[78px] desk:gap-[max(75px,5.4vw)] desk:py-[max(74px,4vw)]"
    >
      <img
        src={portrait}
        alt="Amine, photographe, son appareil à la main"
        width="1200"
        height="1558"
        loading="lazy"
        decoding="async"
        className="mx-auto aspect-[.77] w-[65vw] object-cover tab:w-full"
      />
      <div>
        <p className="label text-center text-[#121211] tab:text-left">Le photographe</p>
        <h2 id="amine" className="title title-md mb-6 mt-[14px] text-center tab:text-left">
          <em>Amine</em>
        </h2>
        <p className="text">
          Je suis un photographe souriant, naturel et à l’écoute, avec une approche élégante et
          discrète.
        </p>
        <p className="text">
          Lors de votre mariage, je veille à créer une atmosphère détendue afin que vous puissiez
          profiter pleinement de chaque instant.
        </p>
        <p className="text">
          Je capture naturellement les émotions, les regards, les sourires et les moments
          spontanés, tout en restant attentif aux détails qui rendent votre journée unique et
          inoubliable.
        </p>
        <div className="mt-[27px] text-center tab:text-left">
          <Link to={contactLink.to} className="btn">
            Écrivez-moi
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
