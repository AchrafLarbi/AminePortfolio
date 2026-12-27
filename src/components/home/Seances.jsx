import { Link } from "react-router-dom";
import { Arrow } from "../ui/Arrow";
import Photo from "../ui/Photo";

const SESSIONS = [
  { id: "09002", focus: "50% 78%", title: "Au pied de la pyramide du Louvre" },
  { id: "09226", focus: "50% 45%", title: "Face à la tour Eiffel" },
  { id: "09314", focus: "50% 55%", title: "Sous le pont de Bir-Hakeim" },
];

export default function Seances() {
  return (
    <section
      aria-labelledby="seances"
      className="mx-auto w-[86vw] pb-[34px] pt-11 tab:w-col tab:py-[78px] desk:py-[max(74px,4vw)]"
    >
      <div className="mb-6 items-baseline justify-between gap-6 tab:mb-[33px] tab:flex">
        <h2 id="seances" className="title title-xl">
          Les <em>séances</em>
        </h2>
        <p className="label mt-4 text-[#121211] tab:mt-0">Mariages à Paris</p>
      </div>

      <ul className="tab:grid tab:grid-cols-3 tab:gap-6">
        {SESSIONS.map(({ id, focus, title }) => (
          <li key={id} className="max-tab:border-t max-tab:border-ink/20 max-tab:py-[18px]">
            <Link
              to="/portfolio"
              className="group grid grid-cols-[32%_1fr] items-center gap-x-[5%] tab:block"
            >
              <div className="overflow-hidden">
                <Photo
                  id={id}
                  alt=""
                  focus={focus}
                  sizes="(min-width: 681px) 30vw, 110px"
                  className="aspect-[.79] w-full object-cover transition-transform duration-[1500ms] ease-in-out group-hover:scale-[1.045] tab:aspect-[.82]"
                />
              </div>
              <div>
                <p className="label mb-2 text-[#121211] max-tab:text-[10px] max-tab:tracking-[0.095em] tab:mb-[9px] tab:mt-[17px]">
                  Paris <span className="mx-[0.7em]">/</span> Séance de couple
                </p>
                <h3 className="title title-card text-balance">
                  {title}{" "}
                  <span className="ml-0.5 inline-block w-[0.72em]">
                    <Arrow />
                  </span>
                </h3>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
