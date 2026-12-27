import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/logo/logo.webp";
import { contactLink, menu } from "../../data/site";
import MenuBar from "./MenuBar";

function NavLinks({ items }) {
  const { pathname } = useLocation();
  return items.map(({ label, to }) => (
    <Link
      key={to}
      to={to}
      aria-current={to === pathname ? "page" : undefined}
      className="border-b border-transparent pb-px hover:opacity-60 aria-[current=page]:border-current"
    >
      {label}
    </Link>
  ));
}

const NAV =
  "hidden items-center gap-[15px] font-label text-[10px] font-medium uppercase leading-[1.35] tracking-[0.07em] text-[#111] tab:flex desk:gap-[clamp(20px,2.4vw,39px)] desk:text-[11px] desk:tracking-[0.145em]";

// Phones: recent iPhones show the page behind Safari's transparent bar, so a fixed white bar
// would have photos passing above it. There, the bar scrolls away with the page and only the
// menu button stays on screen.
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="site-header absolute inset-x-0 top-0 z-40 bg-white tab:fixed">
      <div className="relative flex h-[--header] items-center justify-between px-[6vw] tab:px-[2vw] desk:px-[2.55vw]">
        <nav aria-label="Navigation principale" className={NAV}>
          <NavLinks items={menu.slice(0, 3)} />
        </nav>

        <Link
          to="/"
          aria-label="Captured by Amine, accueil"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <img
            src={logo}
            alt=""
            width="333"
            height="122"
            className="h-auto w-[114px] desk:w-[142px]"
          />
        </Link>

        <div className={`${NAV} ml-auto`}>
          <nav aria-label="Informations" className="contents">
            <NavLinks items={menu.slice(3)} />
            <Link
              to={contactLink.to}
              className="-mx-2 border border-[#bcb6a9] bg-[#edeae3] px-2 py-[10px] text-ink hover:opacity-80 desk:-mx-4 desk:border-ink desk:bg-ink desk:px-4 desk:py-[11px] desk:text-white"
            >
              {contactLink.label}
            </Link>
          </nav>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label="Ouvrir le menu"
          data-scrolled={scrolled}
          className="menu-button grid h-11 w-11 content-center justify-center gap-2 tab:ml-[7px] tab:w-[34px] tab:justify-end tab:gap-1 desk:ml-[calc(clamp(20px,2.4vw,39px)-8px)]"
        >
          <span className="h-px w-[21px] bg-current" />
          <span className="h-px w-[21px] bg-current" />
        </button>
      </div>

      <MenuBar open={open} onClose={close} />
    </header>
  );
}
