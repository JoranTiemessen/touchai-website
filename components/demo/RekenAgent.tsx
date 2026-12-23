"use client";

// Rekentool (demo). Methode: uren = keer per week x minuten x 52 / 12 / 60.
// Kosten = uren x loonkosten per gewerkt uur (CBS 2025: gemiddeld €47,60, aan te passen).
// Wat een agent overneemt: 80%, de grens uit onze garantie. Geen andere aannames.
import { useEffect, useRef, useState } from "react";
import AgentFiguur from "./AgentFiguur";
import WijsNaar from "./WijsNaar";

const CAL_URL = "https://calendly.com/joran-touchaiagency/30min";
const CBS_UURKOSTEN = 47.6;
const GARANTIE = 0.8;

function useTeller(doel: number) {
  const [waarde, setWaarde] = useState(doel);
  const vorige = useRef(doel);
  useEffect(() => {
    const van = vorige.current;
    vorige.current = doel;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setWaarde(doel); return; }
    const start = performance.now();
    let raf = 0;
    const stap = (t: number) => {
      const k = Math.min(1, (t - start) / 450);
      setWaarde(van + (doel - van) * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(stap);
    };
    raf = requestAnimationFrame(stap);
    return () => cancelAnimationFrame(raf);
  }, [doel]);
  return waarde;
}

const euro = (n: number) => "€" + Math.round(n).toLocaleString("nl-NL");

function Schuif({ id, label, waarde, min, max, stap = 1, eenheid, onChange }: {
  id: string; label: string; waarde: number; min: number; max: number; stap?: number; eenheid: string; onChange: (n: number) => void;
}) {
  const pct = ((waarde - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <label htmlFor={id} className="text-[15px] text-gray-600">{label}</label>
        <span className="tabular text-[15px] font-bold text-gray-900">{eenheid === "€" ? euro(waarde) : `${waarde} ${eenheid}`}</span>
      </div>
      <input id={id} type="range" min={min} max={max} step={stap} value={waarde}
        onChange={(e) => onChange(Number(e.target.value))}
        className="roi-slider w-full"
        style={{ background: `linear-gradient(90deg,#4A8EBB ${pct}%,#E5E7EB ${pct}%)` }} />
    </div>
  );
}

export default function RekenAgent() {
  const [keer, setKeer] = useState(20);
  const [min, setMin] = useState(20);
  const [uurkosten, setUurkosten] = useState(Math.round(CBS_UURKOSTEN));
  const [bezig, setBezig] = useState(false);
  const stil = useRef<ReturnType<typeof setTimeout>>();

  const wijzig = (f: (n: number) => void) => (n: number) => {
    f(n);
    setBezig(true);
    clearTimeout(stil.current);
    stil.current = setTimeout(() => setBezig(false), 700);
  };

  const urenMaand = (keer * min * 52) / 12 / 60;
  const kostenJaar = urenMaand * 12 * uurkosten;
  const terugJaar = kostenJaar * GARANTIE;
  const dagenJaar = (urenMaand * 12 * GARANTIE) / 8;

  const tUren = useTeller(urenMaand);
  const tTerug = useTeller(terugJaar);
  const tDagen = useTeller(dagenJaar);

  return (
    <div className="reken-kaart relative rounded-2xl bg-white">
      {/* de agent die meerekent */}
      <div className="absolute -top-[54px] right-6 flex items-end gap-2" aria-hidden="true">
        <div className={`reken-ballon ${bezig ? "is-bezig" : ""}`}>{bezig ? "Even rekenen..." : `${Math.round(dagenJaar)} werkdagen per jaar, die neem ik.`}</div>
        <AgentFiguur lopen={bezig} draagt maat={44} />
      </div>

      <div className="p-6 pb-5">
        <div className="label-mono mb-5" style={{ color: "#3474A0" }}>Wat kost je drukste proces nu?</div>
        <div className="space-y-4">
          <Schuif id="keer" label="Hoe vaak per week?" waarde={keer} min={5} max={150} eenheid="×" onChange={wijzig(setKeer)} />
          <Schuif id="min" label="Hoeveel minuten per keer?" waarde={min} min={2} max={90} eenheid="min" onChange={wijzig(setMin)} />
          <Schuif id="uur" label="Wat kost een uur van die medewerker?" waarde={uurkosten} min={25} max={95} eenheid="€" onChange={wijzig(setUurkosten)} />
        </div>
      </div>

      <div className="px-6 py-5 border-t border-gray-100 grid grid-cols-3 gap-3">
        <div>
          <div className="tabular text-xl font-bold" style={{ color: "#0B1220", fontFamily: "'Inter Tight', sans-serif" }}>{Math.round(tUren)} uur</div>
          <div className="text-[12px] text-gray-400 leading-snug mt-0.5">per maand met de hand</div>
        </div>
        <div>
          <div className="tabular text-xl font-bold" style={{ color: "#0B1220", fontFamily: "'Inter Tight', sans-serif" }}>{euro(kostenJaar)}</div>
          <div className="text-[12px] text-gray-400 leading-snug mt-0.5">kost dat per jaar</div>
        </div>
        <div>
          <div className="tabular text-xl font-bold" style={{ color: "#0B1220", fontFamily: "'Inter Tight', sans-serif" }}>{Math.round(tDagen)} dagen</div>
          <div className="text-[12px] text-gray-400 leading-snug mt-0.5">werk per jaar dat een agent overneemt</div>
        </div>
      </div>

      {/* verdeling: wat de agent doet, wat er bij jullie blijft */}
      <div className="px-6">
        <div className="relative h-2.5 rounded-full overflow-hidden bg-gray-100">
          <div className="absolute inset-y-0 left-0 rounded-full reken-balk" style={{ width: `${GARANTIE * 100}%` }} />
        </div>
        <div className="flex justify-between text-[12px] mt-2">
          <span style={{ color: "#2A5E83" }}>80% agent</span>
          <span className="text-gray-400">20% blijft bij jullie mensen</span>
        </div>
      </div>

      <div className="mt-5 px-6 py-5 rounded-b-2xl flex flex-wrap items-end justify-between gap-x-4 gap-y-12 sm:gap-y-4 reken-voet">
        <div>
          <div className="text-[13px]" style={{ color: "rgba(226,236,246,0.7)" }}>Terug per jaar</div>
          <div className="tabular text-3xl font-bold tracking-[-0.02em] text-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>{euro(tTerug)}</div>
        </div>
        <WijsNaar kant="links" donker>
          <a href={CAL_URL} target="_blank" rel="noopener noreferrer"
          className="btn-primary inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-brand-400 text-white font-semibold text-[15px] hover:bg-brand-300 transition-colors duration-150">
          Plan het gesprek
        </a>
        </WijsNaar>
      </div>
      <p className="text-[11.5px] text-gray-400 leading-snug px-1 pt-3">
        Na het gesprek krijg je gratis een implementatieplan, ook als je niet met ons verder gaat. Uurkosten standaard €47,60: gemiddelde loonkosten per gewerkt uur in Nederland, CBS 2025. Agent neemt 80% over: de grens uit onze garantie.
      </p>
    </div>
  );
}
