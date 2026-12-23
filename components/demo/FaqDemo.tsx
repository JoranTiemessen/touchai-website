"use client";

import { useState } from "react";
import WijsNaar from "./WijsNaar";
import { faqs } from "./faqData";

const CAL_URL = "https://calendly.com/joran-touchaiagency/30min";

// Demo-tekst: valt onder het tekstakkoord van Jesper (S2). Geen nieuwe cijfers, alleen wat al op de site staat.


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
          <WijsNaar kant="rechts">
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-brand-400 text-white font-semibold text-[15px] hover:bg-brand-500 transition-colors duration-150"
              style={{ boxShadow: "0 8px 24px -10px rgba(42,94,131,0.75)" }}>
              Plan het gesprek
            </a>
          </WijsNaar>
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
