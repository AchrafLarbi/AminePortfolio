import { Link } from "react-router-dom";
import { contactLink } from "../data/site";
import { Arrow } from "./ui/Arrow";

const OFFERS = [
  {
    title: "Les 4 premières heures",
    price: "100",
    detail: "4 heures de couverture (400 €)",
  },
  {
    title: "Au-delà de 4 heures",
    price: "70",
    detail: (
      <>
        Tarif réduit à partir de la 5<sup className="text-[0.65em]">e</sup> heure
      </>
    ),
  },
];

export default function WeddingOffers() {
  return (
    <section
      id="offres-mariage"
      tabIndex={-1}
      aria-labelledby="tarifs"
      className="bg-ivory py-12 tab:py-[78px] desk:py-[max(74px,4vw)]"
    >
      <div className="mx-auto w-[86vw] tab:w-col">
        <h2 id="tarifs" className="title title-xl">
          Tarifs <em>mariage</em>
        </h2>

        <div className="mt-9 border-y border-line tab:mt-12 tab:grid tab:grid-cols-2">
          {OFFERS.map(({ title, price, detail }, i) => (
            <div
              key={title}
              className={`pb-6 pt-9 tab:pb-8 tab:pt-11 ${
                i === 0
                  ? "tab:pr-[12%]"
                  : "border-line max-tab:border-t tab:border-l tab:pl-[12%]"
              }`}
            >
              <h3 className="label text-[#121211]">{title}</h3>
              <p className="price my-5 tab:my-6">
                {price}&nbsp;€
                <em className="ml-[0.7em] text-[0.36em] tracking-[-0.02em]">/ h</em>
              </p>
              <p className="text !max-w-none">{detail}</p>
            </div>
          ))}
        </div>

        <p className="text mx-auto mt-6 text-center">Jusqu’à 100 photos retouchées par heure</p>
        <p className="mt-7 text-center">
          <Link to={contactLink.to} className="btn">
            Demander un devis
            <Arrow />
          </Link>
        </p>
      </div>
    </section>
  );
}
