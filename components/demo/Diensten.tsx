"use client";

// Diensten als grote woorden die oplichten terwijl je scrolt (demo).
import { useEffect, useRef, useState } from "react";
import AgentFiguur from "./AgentFiguur";

const diensten = [
  { t: "AI Sales Infrastructuur", s: "Elke lead krijgt meteen antwoord, offertes staan klaar en opvolging gebeurt vanzelf. Niemand valt meer tussen wal en schip." },
  { t: "Operationele AI-agents", s: "Agents die het terugkerende werk overnemen: aanvragen, planning, facturen, opvolging. In de systemen die je al hebt." },
  { t: "Custom AI Engineering", s: "Past het niet in een standaardpakket, dan bouwen we het op maat, op jullie eigen gegevens en koppelingen." },
  { t: "AI-native operatie", s: "We richten je processen zo in dat mensen en agents samen het werk doen. Jij houdt de regie, de agents doen het tikwerk." },
  { t: "Team Enablement", s: "Cursussen op locatie: je mensen leren werken met AI, met hun eigen werk als oefenmateriaal." },
  { t: "Data- & Intelligence-laag", s: "De basis onder alles: je gegevens netjes gekoppeld, zodat elke agent weet wat er speelt en jij ziet wat er gebeurt." },
];

export default function Diensten() {
  const ref = useRef<HTMLDivElement>(null);
  const [actief, setActief] = useState(0);

  useEffect(() => {
    const opScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const totaal = r.height - window.innerHeight;
      const k = Math.min(0.999, Math.max(0, -r.top / Math.max(1, totaal)));
      setActief(Math.floor(k * diensten.length));
    };
    window.addEventListener("scroll", opScroll, { passive: true });
    opScroll();
    return () => window.removeEventListener("scroll", opScroll);
  }, []);

  return (
    <section id="diensten" className="relative">
      {/* mobiel: een rustige lijst, geen scroll-truc */}
      <div className="md:hidden px-5 pt-16 pb-2">
        <div className="label-mono mb-6" style={{ color: "#3474A0" }}>Wat we bouwen</div>
        <ul>
          {diensten.map((d) => (
            <li key={d.t} className="py-5 border-t border-gray-200/80">
              <h3 className="text-[26px] font-bold tracking-[-0.03em] leading-[1.15] text-gray-900" style={{ fontFamily: "'Inter Tight', sans-serif" }}>{d.t}</h3>
              <p className="mt-2 text-[15.5px] text-gray-500 leading-[1.6]">{d.s}</p>
            </li>
          ))}
        </ul>
      </div>
      <div ref={ref} className="hidden md:block relative md:-mt-[22vh] md:-mb-[14vh]" style={{ height: `${diensten.length * 28 + 75}vh` }}>
      <div className="sticky top-24 md:top-28 h-[calc(100dvh-6rem)] md:h-[calc(100dvh-7rem)] flex flex-col justify-center overflow-hidden">
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="label-mono mb-5 text-center" style={{ color: "#3474A0" }}>Wat we bouwen</div>
          <ul className="text-center">
            {diensten.map((d, i) => {
              const aan = i === actief;
              return (
                <li key={d.t} className="relative">
                  <div
                    className={`dienst-woord inline-block font-bold tracking-[-0.035em] leading-[1.12] transition-all duration-500 ${aan ? "is-aan" : ""}`}
                    style={{ fontFamily: "'Inter Tight', sans-serif", fontSize: aan ? "clamp(2.3rem, 6.4vw, 6rem)" : "clamp(1.6rem, 4.2vw, 3.7rem)" }}
                  >
                    {aan && <span className="dienst-hoek" aria-hidden="true" />}
                    {d.t}
                  </div>
                  <div className="grid transition-[grid-template-rows] duration-500 ease-out" style={{ gridTemplateRows: aan ? "1fr" : "0fr" }}>
                    <div className="overflow-hidden">
                      <p className="max-w-xl mx-auto text-[16px] md:text-[17px] text-gray-500 leading-[1.6] pt-2 pb-4">{d.s}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        {/* een agent die meeloopt naar de actieve dienst */}
        <div className="hidden md:block absolute right-[6%] transition-[top] duration-700 ease-out" style={{ top: `${12 + actief * 13}%` }} aria-hidden="true">
          <AgentFiguur maat={48} draagt koffie />
        </div>
      </div>
      </div>
    </section>
  );
}
