"use client";

// Een agent naast een knop die ernaar wijst: "Klik maar, klik maar!" (demo).
import { useEffect, useRef, useState, type ReactNode } from "react";
import AgentFiguur from "./AgentFiguur";

export default function WijsNaar({
  children,
  kant = "links",
  donker = false,
  onder = false,
  herhaal = false,
  maat = 40,
  className = "",
}: {
  children: ReactNode;
  kant?: "links" | "rechts";
  donker?: boolean;
  onder?: boolean; // ballon onder de agent (bijv. in de navigatie)
  herhaal?: boolean; // ballon komt af en toe terug in plaats van te blijven staan
  maat?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [fase, setFase] = useState<0 | 1 | 2>(0); // 0 = nog niet in beeld, 1 = "Hey!", 2 = "Klik maar"
  const [hover, setHover] = useState(false);
  const [zichtbaar, setZichtbaar] = useState(true);

  useEffect(() => {
    if (!herhaal || fase < 2) return;
    // ritme: 4s zichtbaar, 9s weg
    let stop = false;
    const lus = (z: boolean) => {
      if (stop) return;
      setZichtbaar(z);
      window.setTimeout(() => lus(!z), z ? 4000 : 9000);
    };
    window.setTimeout(() => lus(false), 4000);
    return () => { stop = true; };
  }, [herhaal, fase]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          timers.push(window.setTimeout(() => setFase(1), 450));
          timers.push(window.setTimeout(() => setFase(2), 1500));
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const tekst = hover ? "Ja, die!" : fase === 1 ? "Hey!" : "Klik maar, klik maar!";

  const agent = (
    <span className={`wijs-agent ${fase > 0 ? "is-in" : ""} ${kant === "rechts" ? "is-rechts" : "is-links"}`} aria-hidden="true">
      <span className={`wijs-ballon ${donker ? "is-donker" : ""} ${onder ? "is-onder" : ""} ${fase > 0 && (zichtbaar || hover) ? "is-aan" : ""}`}>{tekst}</span>
      <AgentFiguur maat={maat} wijst links={kant === "rechts"} />
    </span>
  );

  return (
    <span
      ref={ref}
      className={`inline-flex items-end gap-1.5 ${className}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {kant === "links" && agent}
      {children}
      {kant === "rechts" && agent}
    </span>
  );
}
