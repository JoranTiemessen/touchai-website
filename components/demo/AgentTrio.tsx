"use client";

import { useEffect, useRef, useState } from "react";
import AgentFiguur from "./AgentFiguur";

// Drie agents lopen het beeld in boven het slotblok en blijven staan.
export default function AgentTrio() {
  const ref = useRef<HTMLDivElement>(null);
  const [binnen, setBinnen] = useState(false);
  const [lopen, setLopen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setBinnen(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setLopen(true);
      setBinnen(true);
      setTimeout(() => setLopen(false), 1700);
    }, { threshold: 0.8 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-[150px] overflow-hidden" aria-hidden="true">
      <div className={`agent-trio ${binnen ? "is-binnen" : ""}`}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="agent-trio-lid" style={{ transitionDelay: `${i * 0.18}s` }}>
            <AgentFiguur lopen={lopen} maat={i === 1 ? 64 : 52} draagt={i === 1} koffie={i === 0} />
          </div>
        ))}
        <div className={`agent-trio-ballon ${binnen && !lopen ? "is-zichtbaar" : ""}`}>Wij staan klaar.</div>
      </div>
    </div>
  );
}
