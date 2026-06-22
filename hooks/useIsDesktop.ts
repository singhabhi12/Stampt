"use client";

import { useEffect, useState } from "react";

const DESKTOP_BP = 768;

export function useIsDesktop() {
  const [desk, setDesk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${DESKTOP_BP}px)`);
    setDesk(mq.matches);
    const h = (e: MediaQueryListEvent) => setDesk(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);
  return desk;
}
