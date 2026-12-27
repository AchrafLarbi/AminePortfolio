/* eslint-disable react/prop-types */
import { Link, useLocation } from "react-router-dom";
import { contactLink, menu, social } from "../../data/site";
import { useModal } from "../../hooks/useModal";
import { Arrow } from "../ui/Arrow";
import Photo from "../ui/Photo";

// Dark panel opened by the two-line icon of the header.
export default function MenuBar({ open, onClose }) {
  const dialog = useModal(open);
  const { pathname } = useLocation();
  const instagram = social[0];

  return (
    <dialog
      ref={dialog}
      aria-label="Menu"
      className="menu-panel"
      onClose={(event) => !event.currentTarget.open && onClose()}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="relative flex min-h-full flex-col justify-center gap-[clamp(18px,4svh,36px)] px-[11%] pb-[29px] pt-[67px]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-[7%] top-[10px] flex h-11 items-center gap-3 px-2 font-garamond text-[19px] italic text-[#e6e5e2] hover:opacity-70"
        >
          Fermer
          <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" aria-hidden="true">
            <path d="m1 1 18 18M1 19 19 1" />
          </svg>
        </button>

        <Photo
          id="09347"
          alt=""
          sizes="200px"
          focus="50% 62%"
          className="ml-[4%] aspect-[4/5] h-[27.5svh] max-h-[290px] min-h-[120px] w-auto self-start object-cover"
        />

        <nav aria-label="Menu du site">
          <ul className="border-t border-white/25">
            {menu.map(({ label, to }, i) => (
              <li key={to}>
                <Link
                  to={to}
                  onClick={onClose}
                  aria-current={to === pathname ? "page" : undefined}
                  className="menu-item"
                >
                  <span aria-hidden="true" className="font-label text-[11px] tracking-[0.1em] text-[#e6e5e2]">
                    0{i + 1}
                  </span>
                  <span className="menu-word">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to={contactLink.to}
            onClick={onClose}
            className="mt-[14px] flex min-h-[42px] items-center justify-center border border-[#edeae3] bg-[#edeae3] font-label text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:bg-transparent hover:text-white focus-visible:bg-transparent focus-visible:text-white"
          >
            {contactLink.label}
          </Link>
        </nav>

        <a
          href={instagram.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[28px] items-center gap-2 self-end font-label text-[11px] font-medium uppercase tracking-[0.14em] hover:opacity-70 [&_svg]:w-[9px]"
        >
          {instagram.label}
          <Arrow />
        </a>
      </div>
    </dialog>
  );
}
