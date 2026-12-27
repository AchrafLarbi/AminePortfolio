import { useMemo, useState } from "react";

// Slideshows keep moving all the time. They only wait while someone goes through them with the
// keyboard: a click or a tap must not stop them for good.
export function useHold() {
  const [held, setHeld] = useState(false);
  const props = useMemo(
    () => ({
      onFocus: (event) => setHeld(event.target.matches(":focus-visible")),
      onBlur: () => setHeld(false),
    }),
    [],
  );
  return [held, props];
}
