import { Link } from "react-router-dom";
import logo from "../../assets/logo/logo.webp";
import { contactLink, email, menu, phone, social } from "../../data/site";
import { Arrow } from "../ui/Arrow";

const LABEL = "font-label text-[11px] uppercase tracking-[0.17em] text-white/60";
const LINK = "footer-link font-label text-[13px] uppercase tracking-[0.13em]";
// 2027 for now, then the year follows the calendar.
const YEAR = Math.max(2027, new Date().getFullYear());

export default function Footer() {
  return (
    <footer
      id="footer"
      tabIndex={-1}
      className="bg-night px-[7vw] text-white [&_:focus-visible]:outline-white tab:px-[5.7vw]"
    >
      <div className="pb-[clamp(38px,4.6vw,84px)] pt-[clamp(52px,6.4vw,120px)]">
        <p className="font-display text-[clamp(22px,2.2vw,40px)] italic leading-[1.1]">
          Parlons de votre mariage
        </p>
        <a
          href={phone.href}
          aria-label={`Appeler le ${phone.label}`}
          className="footer-phone mt-[clamp(14px,1.6vw,30px)]"
        >
          {phone.label}
          <span className="footer-phone-arrow">
            <Arrow />
          </span>
        </a>
      </div>

      <div className="grid gap-x-[4vw] gap-y-10 border-t border-white/20 py-[clamp(34px,3.6vw,64px)] tab:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <h2 className={LABEL}>M’écrire</h2>
          <a
            href={`mailto:${email}`}
            className="footer-link mt-4 text-[clamp(17px,1.5vw,27px)] tracking-[-0.01em]"
          >
            {email}
          </a>
        </div>

        <nav aria-labelledby="footer-site">
          <h2 id="footer-site" className={LABEL}>
            Parcourir
          </h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-5">
            {[...menu, contactLink].map(({ label, to }) => (
              <li key={to} className="py-[7px]">
                <Link to={to} className={LINK}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="tab:justify-self-end">
          <h2 className={LABEL}>Me suivre</h2>
          <ul className="mt-3">
            {social.map(({ label, href }) => (
              <li key={href} className="py-[7px]">
                <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
                  {label}
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-5 border-t border-white/20 py-6 font-label text-[11px] uppercase leading-[1.5] tracking-[0.15em] text-white/70">
        <img
          src={logo}
          alt="Captured by Amine"
          width="333"
          height="122"
          loading="lazy"
          className="h-auto w-[112px] brightness-150 grayscale invert"
        />
        <button
          type="button"
          onClick={() => {
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
          }}
          className="footer-link uppercase tracking-[inherit] tab:order-last"
        >
          Haut de page <span aria-hidden="true">↑</span>
        </button>
        <p className="max-tab:w-full">
          © {YEAR} Captured by Amine · Photographe de mariage, Paris
        </p>
      </div>
    </footer>
  );
}
