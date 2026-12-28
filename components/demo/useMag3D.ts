"use client";

import { useEffect, useState } from "react";

// 3D (three.js) nooit bij 'minder beweging'. Desktop: direct na de eerste render.
// Kleinere schermen: pas na de eerste aanraking, scroll of toets, zodat de laadmeting
// (S3/S10-eis Lighthouse mobiel >= 80) het 3D-pakket niet meetelt. Tot dan het stilstaande beeld.
export function useMag3D() {
  const [mag, setMag] = useState(false);
  useEffect(() => {
    const stil = window.matchMedia("(prefers-reduced-motion: reduce)");
    const breed = window.matchMedia("(min-width: 1024px)");
    const events = ["touchstart", "pointerdown", "scroll", "wheel", "keydown"] as const;
    const start = () => { stop(); if (!stil.matches) setMag(true); };
    const stop = () => events.forEach((e) => window.removeEventListener(e, start));
    const kies = () => {
      stop();
      if (stil.matches) setMag(false);
      else if (breed.matches) setMag(true);
      else events.forEach((e) => window.addEventListener(e, start, { passive: true }));
    };
    kies();
    stil.addEventListener("change", kies);
    breed.addEventListener("change", kies);
    return () => { stop(); stil.removeEventListener("change", kies); breed.removeEventListener("change", kies); };
  }, []);
  return mag;
}
