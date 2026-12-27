/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { getPhoto } from "../../data/photos";
import { useInView } from "../../hooks/useInView";
import { Arrow } from "../ui/Arrow";

const TOP = ["04277", "00254", "09432", "05218", "03308", "08127", "02171", "09942", "08071"];
const BOTTOM = ["06202", "07882", "04442", "00614", "08568", "02109", "04060", "08215"];

// Each row is repeated three times so that the movement loops without a visible jump.
function Reel({ ids }) {
  const photos = [...ids, ...ids, ...ids].map(getPhoto);
  return (
    <div className="reel">
      {photos.map(({ id, small, preview, width, height }, i) => (
        <img
          key={`${id}-${i}`}
          src={small}
          width={width}
          height={height}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ background: `${preview} 50% 50% / cover no-repeat` }}
        />
      ))}
    </div>
  );
}

export default function PortfolioBand() {
  const [ref, inView] = useInView({ threshold: 0, rootMargin: "200px" });

  return (
    <section
      ref={ref}
      aria-labelledby="le-portfolio"
      className={`reel-band ${inView ? "" : "is-still"}`}
    >
      <Reel ids={TOP} />
      <Reel ids={BOTTOM} />
      <div className="reel-veil absolute inset-0 grid place-content-center justify-items-center text-center">
        <h2 id="le-portfolio" className="reel-title">
          <em>Le</em> Portfolio
        </h2>
        <Link to="/portfolio" className="btn btn-light mt-[27px] !border-white">
          Voir les photographies
          <Arrow />
        </Link>
      </div>
    </section>
  );
}
