"use client";

import { useState } from "react";
import AgentFiguur from "./AgentFiguur";

const CAL_URL = "https://calendly.com/joran-touchaiagency/30min";

// Demo-tekst: valt onder het tekstakkoord van Jesper (S2). Geen nieuwe cijfers, alleen wat al op de site staat.
const faqs = [
  { q: "Werkt het met mijn bestaande systemen?", a: "Ja. De agents werken in de tools die je nu al gebruikt: je mail (Gmail of Outlook), WhatsApp, je CRM, je planning en je boekhoudpakket. Er komt geen nieuw systeem bij dat je team moet leren. Heeft een pakket geen koppeling, dan hoor je dat in het eerste gesprek en niet halverwege." },
  { q: "Hoe verloopt een traject?", a: "Eerst het gesprek. Binnen vijf werkdagen krijg je je procesoverzicht: je keten van aanvraag tot betaling, met de plekken waar het nu met de hand gaat. Op dag 10 draait je eerste agent op je eigen werk, binnen dertig dagen de rest. Daarna bewaken en verbeteren wij ze." },
  { q: "Ik heb hier geen tijd voor.", a: "Je bent ongeveer één call kwijt. Daarin lopen we je werk door en zet jij de toegang voor ons klaar. Daarna halen we de voorbeelden zelf uit je systemen en bouwen, testen en koppelen wij alles. Je kijkt alleen mee op de momenten dat er iets te beslissen valt." },
  { q: "Doet de agent alles zelf, of kijkt er iemand mee?", a: "Dat spreken we per stap af. Routinewerk handelt de agent zelf af. Waar een fout geld of een klant kan kosten, zet hij het klaar en keurt iemand van jullie het goed. Jij bepaalt waar die grens ligt, en je kunt hem later verschuiven." },
  { q: "Onze data is een rommel.", a: "Dat is bijna altijd zo. We werken met twintig echte voorbeelden uit je eigen praktijk, met alle uitzonderingen erin. Daar leert de agent van wat jouw mensen nu met de hand oplossen. Opruimen vooraf hoeft niet: dit is geen dataproject." },
  { q: "We hebben al eens iets met AI geprobeerd en het viel stil.", a: "Dat horen we vaak. Iets bouwen kan tegenwoordig bijna iedereen; het gaat mis als daarna niemand kijkt of het nog draait. Wij bewaken elke agent. Komt er niets meer doorheen of loopt er iets vast, dan krijgen wij een melding en lossen we het op. Daar is de maandprijs voor." },
  { q: "Is mijn data veilig?", a: "Ja. De agents draaien in je eigen accounts en we werken volgens de AVG, met een verwerkersovereenkomst. We zien alleen wat nodig is voor het werk dat de agent overneemt." },
  { q: "Wat als het niet werkt?", a: "Werken betekent bij ons: minstens 80% van het werk loopt er in de laatste twee weken echt doorheen. Lukt dat niet, dan kies jij: je investering terug, of wij werken kosteloos door tot het wel draait, met een grens van vijftien dagen. In beide gevallen blijven de agents staan, met documentatie en overdracht." },
  { q: "Straks zijn mijn mensen hun werk kwijt.", a: "Nee. Het gaat er juist om dat je mensen leren werken met AI. De agents nemen het werk over waar niemand voor is aangenomen: overtypen, doorsturen, nalopen. Je mensen sturen de agents aan, keuren af en goed, en houden tijd over voor klanten, kwaliteit en het werk dat geld oplevert. We leren ze hoe dat werkt, zodat ze er zelf beter van worden." },
  { q: "Geven jullie ook cursussen op locatie?", a: "Ja. We komen bij je op kantoor en leren je team werken met AI, met hun eigen werk als oefenmateriaal. Dat kan los, of als onderdeel van een traject, zodat je mensen weten wat de agents doen en hoe ze ermee samenwerken." },
  { q: "Wat kost het?", a: "Dat hangt af van hoeveel processen eruit kunnen, en dat weten we pas na het gesprek. Je hoort het bedrag in datzelfde gesprek, niet in een offerte drie dagen later. Het bouwen betaal je in twee helften: de eerste bij de start, de tweede als de laatste agent draait. Daarna betaal je een maandprijs voor bewaking en onderhoud." },
  { q: "Voor welke bedrijven is dit?", a: "Nederlandse MKB-bedrijven van 10 tot 100 man waar elke week hetzelfde werk terugkomt: aanvragen, offertes, planning, facturen, opvolging. Zijn er minder dan vier van dat soort processen, dan zeggen we dat in het gesprek gewoon tegen je. We nemen maximaal 2 nieuwe trajecten per maand aan." },
  { q: "Wie zijn jullie?", a: "Touch AI is van Jesper en Joran Tiemessen. We bouwen de agents zelf, en je spreekt ons ook zelf: van het eerste gesprek tot de bewaking erna." },
];

export default function FaqDemo() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 md:py-32 overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-16">
        <div className="lg:sticky lg:top-32 self-start">
          <div className="label-mono mb-4" style={{ color: "#3474A0" }}>Veelgestelde vragen</div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mb-5" style={{ fontFamily: "'Inter Tight', sans-serif", color: "#0B1220" }}>
            Alles wat je wilt weten
          </h2>
          <p className="text-lg text-gray-500 leading-[1.7] mb-8">
            Staat je vraag er niet bij? Stel hem in het gesprek. Dertig minuten, en je weet waar je staat.
          </p>
          <div className="flex items-end gap-4">
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-brand-400 text-white font-semibold text-[15px] hover:bg-brand-500 transition-colors duration-150"
              style={{ boxShadow: "0 8px 24px -10px rgba(42,94,131,0.75)" }}>
              Plan het gesprek
            </a>
            <div className="hidden sm:block" aria-hidden="true"><AgentFiguur maat={46} koffie /></div>
          </div>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`faq-item rounded-2xl bg-white ${isOpen ? "is-open" : ""}`}>
                <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                  className="w-full text-left px-6 py-5 flex items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded-2xl">
                  <span className="flex-1 text-[17px] font-semibold text-gray-900" style={{ fontFamily: "'Inter Tight', sans-serif" }}>{f.q}</span>
                  <span className="w-7 h-7 rounded-full grid place-items-center shrink-0 transition-transform duration-300"
                    style={{ background: isOpen ? "#4A8EBB" : "#EEF2F7", color: isOpen ? "#fff" : "#2A5E83", transform: isOpen ? "rotate(45deg)" : "none" }}>+</span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-300 ease-out" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[16px] text-gray-500 leading-[1.7]">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
