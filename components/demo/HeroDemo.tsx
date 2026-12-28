"use client";

import dynamic from "next/dynamic";
import RekenAgent from "./RekenAgent";
import AgentStoet from "./AgentStoet";
import Image from "next/image";
import { useMag3D } from "./useMag3D";

// 3D laadt pas in de browser, na de tekst
// zolang het 3D-pakket laadt blijft het stilstaande beeld staan, dus geen leeg vlak
const BreinBeeld = () => (
  <Image
    src="/brein-mobiel.webp"
    alt="Het brein van puntjes met drie agents die het werk overnemen"
    width={780}
    height={660}
    priority
    unoptimized
    className="h-full w-full object-contain"
  />
);
const AgentBrein3D = dynamic(() => import("./AgentBrein3D"), { ssr: false, loading: () => <BreinBeeld /> });


const stats = [
  { value: "Dag 10", label: "draait je eerste agent op je eigen werk" },
  { value: "30 dagen", label: "tot de rest van je agents draait" },
  { value: "1 call", label: "en je regelt de toegang, de rest doen wij" },
];

export default function HeroDemo() {
  const mag3D = useMag3D();

  return (
    <section className="relative min-h-[92dvh] flex items-center pt-28 overflow-hidden">
      {/* dot-veld, bolvormig gemaskeerd */}
      <div className="dotfield" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 62% 42%, rgba(110,173,212,0.16) 0%, transparent 65%)",
        }}
      />

      <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 relative z-10">
            {/* label met hoekmarkeringen */}
            <div className="brackets label-mono inline-block mb-8" style={{ color: "#3474A0" }}>
              Jouw AI-partner voor het MKB
            </div>

            <h1
              className="font-bold text-gray-900 leading-[1.02] tracking-[-0.035em]"
              style={{ fontFamily: "'Inter Tight', sans-serif", fontSize: "clamp(2.35rem, 4.6vw, 4.4rem)" }}
            >
              <span className="block">
                {"Focus op het echte werk.".split(" ").map((w, i) => (
                  <span key={i} className="kop-woord" style={{ animationDelay: `${0.08 * i}s` }}>{w}&nbsp;</span>
                ))}
              </span>
              <span className="block">
                {"Het terugkerende doen wij.".split(" ").map((w, i) => (
                  <span key={i} className="kop-woord kop-glans" style={{ animationDelay: `${0.4 + 0.08 * i}s, ${1.6 + 0.12 * i}s` }}>{w}&nbsp;</span>
                ))}
              </span>
            </h1>

            <div className="mt-8 max-w-[560px] tekst-in">
            <p className="text-[17px] text-gray-500 leading-[1.65]">
                Aanvragen, offertes, facturen, opvolging. Wij bouwen de agents die dat overnemen, op
                de systemen die je nu al gebruikt.{" "}
                <strong className="font-semibold text-gray-800">
                  Werkt het niet binnen 30 dagen, dan krijg je je investering terug
                </strong>{" "}
                en blijven de agents staan.
              </p>

            </div>
          </div>

          {/* de 3D-scène: agents nemen het werk over */}
          <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 self-start scene-in lg:sticky lg:top-24 -mt-6 lg:mt-0">
            <div className="relative h-[330px] sm:h-[440px] lg:h-[640px] -mx-6 lg:mr-0 lg:ml-0">
              {mag3D ? (
                <AgentBrein3D className="h-full w-full" />
              ) : (
                <BreinBeeld />
              )}
            </div>
            <div className="-mt-2 lg:-mt-24"><AgentStoet /></div>
          </div>

          {/* rekenagent: op mobiel onder het brein, op desktop onder de tekst */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 relative z-10 mt-16 lg:mt-14 max-w-[560px] tekst-in">
            <RekenAgent />
            <a href="#ai-team" className="inline-block mt-4 text-[15px] font-medium text-gray-500 hover:text-brand-500 link-underline transition-colors duration-200">
              Of kijk eerst waar het werk zit →
            </a>
          </div>
        </div>

        {/* cijfers in mono, op een lijn onderaan */}
        <div className="mt-14 pt-8 border-t border-gray-200/70 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-4">
              <div
                className="tabular text-2xl md:text-3xl font-semibold tracking-[-0.02em] whitespace-nowrap"
                style={{ color: "#2A5E83", fontFamily: "'Inter Tight', sans-serif" }}
              >
                {stat.value}
              </div>
              <div className="label-mono text-gray-400 leading-[1.5]" style={{ letterSpacing: "0.08em" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
