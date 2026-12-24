"use client";

import { useEffect, useState } from "react";

// 3D (three.js) alleen op desktopbreedte en zonder 'minder beweging'. Mobiel krijgt een stilstaand beeld:
// S3/S10-eis Lighthouse mobiel prestaties >= 80. Server-render en eerste render: geen 3D.
export function useMag3D() {
  const [mag, setMag] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const zet = () => setMag(mq.matches);
    zet();
    mq.addEventListener("change", zet);
    return () => mq.removeEventListener("change", zet);
  }, []);
  return mag;
}
