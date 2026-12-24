"use client";

import AgentFiguur from "./AgentFiguur";

// Onder het brein: agents lopen met een klus over de werkvloer en leggen hem in de bak "Klaar".
const klussen = ["Offerte", "Factuur", "Planning"];

export default function AgentStoet() {
  return (
    <div className="agent-stoet relative h-[92px] mx-auto max-w-[520px] select-none" aria-hidden="true">
      <div className="absolute left-0 right-[84px] bottom-[14px] h-[3px] rounded-full stoet-vloer" />
      {klussen.map((k, i) => (
        <div key={k} className="stoet-loper absolute bottom-[16px] left-0" style={{ animationDelay: `${i * 3}s` }}>
          <div className="stoet-kaart">
            <span className="stoet-vink">✓</span>
            {k}
          </div>
          <AgentFiguur lopen maat={30} />
        </div>
      ))}
      <div className="absolute right-0 bottom-[6px] w-[78px] h-[46px] rounded-xl stoet-bak grid place-items-center">
        <span className="label-mono text-[10px]" style={{ color: "#3474A0" }}>Klaar</span>
      </div>
    </div>
  );
}
