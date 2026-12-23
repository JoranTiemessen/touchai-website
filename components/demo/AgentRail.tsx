"use client";

import { useEffect, useRef, useState } from "react";
import AgentFiguur from "./AgentFiguur";

// Per sectie wat de agent zegt terwijl je erlangs scrollt.
const zinnen: { id: string; tekst: string }[] = [
  { id: "top", tekst: "Scroll mee, dan laat ik zien wat ik overneem." },
  { id: "ai-team", tekst: "Hier zit het werk. De rode stippen pak ik op." },
  { id: "diensten", tekst: "Dit is wat we bouwen. Ik ben er één van." },
  { id: "cases", tekst: "Dit zijn klanten van ons. Vraag het ze gerust." },
  { id: "aanpak", tekst: "Op dag 10 draai ik op jouw eigen werk." },
  { id: "garantie", tekst: "Werk ik niet binnen 30 dagen, dan krijg je je geld terug." },
  { id: "prijs", tekst: "Dit kost het, zonder kleine letters." },
  { id: "faq", tekst: "Vraag het gerust, ook in het gesprek." },
  { id: "team", tekst: "Dit zijn de mensen die mij bouwen." },
  { id: "blog", tekst: "Hier schrijven ze over wat ze tegenkomen." },
  { id: "contact", tekst: "Plan het gesprek, dan kijken we waar ik begin." },
];

export default function AgentRail() {
  const [voortgang, setVoortgang] = useState(0);
  const [lopen, setLopen] = useState(false);
  const [links, setLinks] = useState(false);
  const [zin, setZin] = useState(zinnen[0].tekst);
  const laatste = useRef(0);
  const stop = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const opScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setVoortgang(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
      setLinks(y < laatste.current);
      laatste.current = y;
      setLopen(true);
      clearTimeout(stop.current);
      stop.current = setTimeout(() => setLopen(false), 160);

      // actieve sectie: de laatste waarvan de bovenkant boven het midden van het scherm staat
      let actief = zinnen[0].tekst;
      for (const z of zinnen.slice(1)) {
        const el = document.getElementById(z.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.55) actief = z.tekst;
      }
      setZin(actief);
    };
    window.addEventListener("scroll", opScroll, { passive: true });
    opScroll();
    setLopen(false);
    return () => window.removeEventListener("scroll", opScroll);
  }, []);

  return (
    <div className="agent-rail" aria-hidden="true">
      <div className="agent-rail-lijn">
        <div className="agent-rail-gedaan" style={{ width: `${voortgang * 100}%` }} />
      </div>
      <div className="agent-rail-loper" style={{ left: `calc(${voortgang} * (100% - 44px))` }}>
        <div className={`agent-ballon ${voortgang < 0.2 ? "is-links" : voortgang > 0.8 ? "is-rechts" : ""}`} key={zin}>{zin}</div>
        <AgentFiguur lopen={lopen} links={links} draagt={voortgang > 0.12} />
      </div>
    </div>
  );
}
