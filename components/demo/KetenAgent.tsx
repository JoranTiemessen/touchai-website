"use client";

import { useEffect, useRef, useState } from "react";
import AgentFiguur from "./AgentFiguur";

const stations = [
  { lb: "Aanvraag", m: true },
  { lb: "Offerte", m: true },
  { lb: "Akkoord", m: false },
  { lb: "Inplannen", m: false },
  { lb: "Uitvoeren", m: false },
  { lb: "Factuur", m: true },
  { lb: "Betaling", m: true },
  { lb: "Opvolging", m: true },
];

const processen = [
  { n: "01", t: "Aanvraag verwerken", s: "Binnenkomende aanvraag classificeren, verrijken en in je systeem zetten." },
  { n: "02", t: "Offerte of calculatie opstellen", s: "Uit de aanvraag, met jouw prijzen en voorwaarden, klaar voor akkoord." },
  { n: "03", t: "Persoonlijke opvolging", s: "Geen standaardherinnering, maar een bericht dat naar de situatie verwijst." },
  { n: "04", t: "Factuur opstellen en versturen", s: "Uit het CRM, geboekt in je administratie, zonder overtypen." },
  { n: "05", t: "Achter de betaling aan", s: "Vervaldatum voorbij, dan gaat er vanzelf een persoonlijk bericht uit." },
  { n: "06", t: "Weekrapport", s: "Maandagochtend staat er wat er door de agents heen is gegaan." },
];

const gesprek = [
  { van: "agent", tekst: "Je offerte voor Van Dijk staat sinds dinsdag open. Zal ik er vrijdag achteraan?" },
  { van: "jij", tekst: "Ja, doe maar." },
  { van: "agent", tekst: "Gedaan. Ik hou de reactie in de gaten en zet het in je weekrapport." },
];

// Demo: de agent loopt langs de keten en neemt elke rode stip over.
export default function KetenAgent() {
  const [open, setOpen] = useState<string | null>(null);
  const [plek, setPlek] = useState(-1); // station waar de agent staat
  const [over, setOver] = useState<Set<number>>(new Set());
  const [lopen, setLopen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handIdx = stations.map((s, i) => (s.m ? i : -1)).filter((i) => i >= 0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOver(new Set(handIdx));
      return;
    }
    const timers: ReturnType<typeof setTimeout>[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let t = 300;
        stations.forEach((s, i) => {
          timers.push(setTimeout(() => { setPlek(i); setLopen(true); }, t));
          t += 650;
          timers.push(setTimeout(() => setLopen(false), t));
          if (s.m) {
            t += 250;
            timers.push(setTimeout(() => setOver((o) => new Set(o).add(i)), t));
            t += 450;
          } else {
            t += 100;
          }
        });
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, []);

  const aantalOver = over.size;

  return (
    <section id="ai-team" className="relative py-24 md:py-32 overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <div className="label-mono mb-4" style={{ color: "#3474A0" }}>Waar zit het werk</div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mb-5" style={{ fontFamily: "'Inter Tight', sans-serif", color: "#0B1220" }}>
            Van aanvraag tot betaling zitten er acht stappen.
          </h2>
          <p className="text-lg text-gray-500 leading-[1.7]">
            Bij de meeste bedrijven gaan er vijf met de hand. Elke rode stip is een plek waar iemand
            gegevens overneemt, natrekt of achteraan gaat. En elke rode stip kan een agent zijn.
          </p>
        </div>

        {/* de keten */}
        <div className="relative mb-16" ref={ref}>
          {/* de lopende agent, alleen op brede schermen waar de keten op één rij staat */}
          <div
            className="hidden md:block absolute z-10 transition-[left] duration-[650ms] ease-in-out"
            style={{ top: -74, left: plek < 0 ? "-4%" : `calc(${(plek + 0.5) / 8 * 100}% - 28px)`, opacity: plek < 0 ? 0 : 1 }}
            aria-hidden="true"
          >
            <AgentFiguur lopen={lopen} maat={56} />
          </div>
          <div className="hidden md:block absolute left-[6%] right-[6%] top-[27px] h-[3px] bg-gray-200" />
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-y-8">
            {stations.map((s, i) => {
              const isOver = over.has(i);
              return (
              <div key={s.lb} className="relative text-center px-1">
                <div
                  className="w-[54px] h-[54px] rounded-full mx-auto mb-4 grid place-items-center transition-all duration-500"
                  style={
                    isOver
                      ? { background: "#4A8EBB", boxShadow: "0 0 0 10px rgba(74,142,187,0.16)" }
                      : s.m
                      ? { background: "#C2413F", boxShadow: "0 0 0 10px rgba(194,65,63,0.12)" }
                      : { background: "#EDF1F5", border: "3px solid #E1E7EE" }
                  }
                >
                  {isOver && (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <div className={`text-[13px] font-bold uppercase tracking-wide ${s.m ? "text-gray-900" : "text-gray-400"}`}>
                  {s.lb}
                </div>
                {s.m && (
                  <div className="label-mono mt-2" style={{ color: isOver ? "#3474A0" : "#C2413F", fontSize: 10 }}>
                    {isOver ? "agent" : "met de hand"}
                  </div>
                )}
              </div>
              );
            })}
          </div>
        </div>

        <p className="text-center text-[15px] text-gray-500 -mt-6 mb-14 tabular" aria-live="polite">
          {aantalOver === 0 ? "Vijf stappen met de hand." : aantalOver < 5 ? `${aantalOver} van 5 overgenomen door een agent.` : "Alle vijf overgenomen. Jij kijkt alleen nog mee."}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-10">
          {/* genummerde processen */}
          <div>
            <div className="label-mono mb-5" style={{ color: "#8A94A6" }}>Wat we daar weghalen</div>
            <div className="divide-y divide-gray-200 border-y border-gray-200">
              {processen.map((p) => {
                const isOpen = open === p.n;
                return (
                  <button
                    key={p.n}
                    onClick={() => setOpen(isOpen ? null : p.n)}
                    className="w-full text-left py-5 flex gap-5 items-start group focus-visible:outline-none"
                  >
                    <span className="label-mono pt-1 shrink-0" style={{ color: "#4A8EBB" }}>{p.n}</span>
                    <span className="flex-1">
                      <span className="block text-[19px] font-bold tracking-[-0.01em] text-gray-900 group-hover:text-brand-500 transition-colors duration-200"
                        style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                        {p.t}
                      </span>
                      <span
                        className="grid transition-[grid-template-rows] duration-300 ease-out"
                        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                      >
                        <span className="overflow-hidden">
                          <span className="block text-[15px] text-gray-500 leading-relaxed pt-2">{p.s}</span>
                        </span>
                      </span>
                    </span>
                    <span className={`text-gray-300 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* zo klinkt dat */}
          <div>
            <div className="label-mono mb-5" style={{ color: "#8A94A6" }}>Zo klinkt dat in de praktijk</div>
            <div className="card-elevated rounded-2xl p-6 md:p-7">
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-gray-100">
                <span className="w-2 h-2 rounded-full" style={{ background: "#2C8F5E" }} />
                <span className="text-[13px] font-semibold text-gray-500">Opvolg-agent · draait sinds 14 dagen</span>
              </div>
              <div className="space-y-3">
                {gesprek.map((g, i) => (
                  <div key={i} className={`flex ${g.van === "jij" ? "justify-end" : "justify-start"}`}>
                    <div
                      className="max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-[1.5]"
                      style={
                        g.van === "jij"
                          ? { background: "#4A8EBB", color: "#fff", borderBottomRightRadius: 6 }
                          : { background: "#F1F3F7", color: "#0B1220", borderBottomLeftRadius: 6 }
                      }
                    >
                      {g.tekst}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[13px] text-gray-400 mt-5 pt-4 border-t border-gray-100">
                Drie regels, en de offerte blijft niet liggen. Dat is één rode stip die weg is.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
