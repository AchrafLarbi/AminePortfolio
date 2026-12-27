/* eslint-disable react/prop-types */
import { useRef } from "react";
import { photos } from "../data/photos";
import { useModal } from "../hooks/useModal";
import { ArrowButton } from "./ui/Arrow";
import Photo from "./ui/Photo";

// Full-screen photo viewer: arrows on screen and on the keyboard, swipe, Escape to close.
export default function Viewer({ id, onChange, onClose }) {
  const open = id !== null;
  const dialog = useModal(open);
  const touch = useRef(null);
  const index = photos.findIndex((photo) => photo.id === id);
  const move = (step) => onChange(photos[(index + step + photos.length) % photos.length].id);

  return (
    <dialog
      ref={dialog}
      aria-label="Photographies en plein écran"
      className="viewer"
      onClose={(event) => !event.currentTarget.open && onClose()}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}
      onTouchStart={(event) => {
        touch.current = event.touches.length === 1 ? event.touches[0].clientX : null;
      }}
      onTouchEnd={(event) => {
        if (touch.current === null) return;
        const distance = event.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1);
      }}
    >
      {open && (
        <div className="relative flex h-full items-center justify-between">
          <ArrowButton
            to="left"
            label="Photo précédente"
            className="z-10 !w-14 self-stretch !h-auto max-tab:absolute max-tab:inset-y-[30%] max-tab:left-0"
            onClick={() => move(-1)}
          />
          <Photo
            key={id}
            id={id}
            eager
            sizes="100vw"
            className="h-[85dvh] w-full min-w-0 flex-1 object-contain"
          />
          <ArrowButton
            to="right"
            label="Photo suivante"
            className="z-10 !w-14 self-stretch !h-auto max-tab:absolute max-tab:inset-y-[30%] max-tab:right-0"
            onClick={() => move(1)}
          />
          <p
            aria-live="polite"
            className="absolute bottom-[2.2%] left-1/2 -translate-x-1/2 font-label text-[13px] tracking-[0.12em]"
          >
            {index + 1} / {photos.length}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="arrow-btn absolute right-2 top-[6px] z-10"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" aria-hidden="true">
              <path d="m1 1 18 18M1 19 19 1" />
            </svg>
          </button>
        </div>
      )}
    </dialog>
  );
}
