import { useEffect, useRef } from "react";

// Opens a native <dialog> (keyboard focus stays inside, Escape closes it)
// and stops the page behind it from scrolling.
export function useModal(open) {
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const dialog = ref.current;
    const root = document.documentElement;
    root.style.setProperty("--scrollbar", `${window.innerWidth - root.clientWidth}px`);
    root.classList.add("is-locked");
    dialog.showModal();
    return () => {
      dialog.close();
      root.classList.remove("is-locked");
    };
  }, [open]);

  return ref;
}
