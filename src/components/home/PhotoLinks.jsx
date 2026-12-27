import { Link } from "react-router-dom";
import { useInView } from "../../hooks/useInView";
import Photo from "../ui/Photo";
import { Arrow } from "../ui/Arrow";

const LINKS = [
  { id: "09196", focus: "50% 88%", to: "/portfolio", title: ["Découvrir", "le portfolio"] },
  { id: "04787", focus: "50% 0%", to: "/#a-propos", title: ["Faire", "connaissance"] },
  { id: "06256", focus: "50% 45%", to: "/#offres-mariage", title: ["Consulter", "les tarifs"] },
];

// Three tall photos leading to the main sections. They open vertically as they come into view.
export default function PhotoLinks() {
  const [ref, seen] = useInView({ once: true });

  return (
    <nav
      ref={ref}
      aria-label="Accès rapides"
      className="tab:mx-auto tab:grid tab:w-col tab:grid-cols-3 tab:gap-6"
    >
      {LINKS.map(({ id, focus, to, title: [first, second] }, i) => (
        <Link
          key={id}
          to={to}
          className="photo-link transition-[clip-path] duration-[1200ms] ease-[cubic-bezier(.15,.55,.3,1)]"
          style={{
            clipPath: seen ? "inset(0)" : "inset(10% 0)",
            transitionDelay: `${i * 120}ms`,
          }}
        >
          <Photo id={id} alt="" focus={focus} sizes="(min-width: 681px) 30vw, 100vw" />
          <span className="photo-link-text">
            <em>{first}</em> {second}
            <span
              aria-hidden="true"
              className="absolute bottom-[7%] left-[8%] font-sans text-[13px] font-medium leading-none tracking-[0.18em] tab:font-label tab:text-[15px] tab:font-normal tab:tracking-[0.09em]"
            >
              0{i + 1}
            </span>
            <span className="absolute bottom-[6.5%] right-[8%] w-[15px] tab:hidden">
              <Arrow />
            </span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
