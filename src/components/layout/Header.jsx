import { useCallback, useState } from "react";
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

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <header className="site-header fixed inset-x-0 top-0 z-40 bg-white">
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
          className="ml-auto grid h-11 w-11 content-center justify-end gap-2 pr-0.5 tab:ml-[7px] tab:gap-1 tab:pr-0 tab:w-[34px] desk:ml-[calc(clamp(20px,2.4vw,39px)-8px)]"
        >
          <span className="h-px w-[21px] bg-[#5c5a56]" />
          <span className="h-px w-[21px] bg-[#5c5a56]" />
        </button>
      </div>

      <MenuBar open={open} onClose={close} />
    </header>
  );
}
