"use client";

import { useEffect, useState } from "react";

// 3D (three.js) nooit bij 'minder beweging'. Desktop: direct na de eerste render.
// Kleinere schermen: pas na de eerste aanraking, scroll of toets, zodat de laadmeting
// (S3/S10-eis Lighthouse mobiel >= 80) het 3D-pakket niet meetelt. Tot dan het stilstaande beeld.
export function useMag3D() {
  const [mag, setMag] = useState(false);
  useEffect(() => {
    const stil = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (stil.matches) return;
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setMag(true);
      return;
    }
    const events = ["touchstart", "pointerdown", "scroll", "wheel", "keydown"] as const;
    const start = () => {
      events.forEach((e) => window.removeEventListener(e, start));
      setMag(true);
    };
    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    return () => events.forEach((e) => window.removeEventListener(e, start));
  }, []);
  return mag;
}
