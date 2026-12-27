import { Link } from "react-router-dom";
import { Arrow } from "./ui/Arrow";

const SERVICES = [
  {
    title: "Mariages",
    text: "Des préparatifs à la soirée, en passant par la mairie et les photos de couple au parc. Je raconte votre journée à travers ses émotions, ses détails et ses instants importants.",
  },
  {
    title: "Événements & soirées",
    text: "Anniversaires, réceptions, soirées privées ou événements professionnels. Je capture l’ambiance, les moments forts et les personnes qui les rendent uniques.",
  },
  {
    title: "Portraits & séances photo",
    text: "Seul, en couple ou en famille, en extérieur à Paris. Des images soignées et naturelles, qui reflètent votre personnalité.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      tabIndex={-1}
      aria-labelledby="services-titre"
      className="mx-auto pb-[13vw] pt-[43px] tab:w-col tab:pb-20 tab:pt-[max(54px,3.1vw)]"
    >
      <div className="mx-[7vw] tab:mx-0 tab:grid tab:items-baseline tab:grid-cols-[1fr_1.1fr] tab:gap-[7%] desk:mx-[4%] desk:grid-cols-2 desk:gap-[10%]">
        <h2 id="services-titre" className="title title-xl">
          <em>Les services</em>
        </h2>
        <p className="text mt-5 tab:mt-0 tab:!max-w-none">Des moments vrais, en toute discrétion.</p>
      </div>

      <div className="mx-[7vw] mt-[35px] border-t border-line tab:mx-0 tab:mt-9 desk:mx-[4%] desk:mt-[42px]">
        {SERVICES.map(({ title, text }, i) => (
          <details key={title} className="fold">
            <summary>
              0{i + 1} — {title}
            </summary>
            <p className="text my-[1.3em] !max-w-none tab:text-justify">{text}</p>
          </details>
        ))}
      </div>

      <div className="mx-[7vw] pt-[7vw] tab:mx-0 tab:pt-5 desk:mx-[4%]">
        <Link to="/portfolio" className="text-link !text-[15px]">
          Voir le portfolio
          <Arrow />
        </Link>
      </div>
    </section>
  );
}
