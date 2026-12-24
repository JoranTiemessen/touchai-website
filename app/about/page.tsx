import type { Metadata } from "next";
import { pageMeta, breadcrumbs, JsonLd } from "@/lib/seo";
import Image from "next/image";
import NavbarDemo from "@/components/demo/NavbarDemo";
import Footer from "@/components/Footer";
import WijsNaar from "@/components/demo/WijsNaar";

// /about in de stijl van het goedgekeurde ontwerp (S3), tekst = bewijs/S2/tekst.md sectie 13 (akkoord 23-12).
export const metadata: Metadata = pageMeta({
  title: "Over ons · Touch AI Agency",
  description:
    "Touch AI is van de broers Joran en Jesper Tiemessen. We bouwen AI-agents die terugkerend werk overnemen bij Nederlandse MKB-bedrijven, op de systemen die ze al gebruiken. Werkt het niet binnen 30 dagen, dan krijg je je investering terug.",
  path: "/about",
});

const CAL_URL = "https://calendly.com/joran-touchaiagency/30min";
const KOP = { fontFamily: "'Inter Tight', sans-serif", color: "#0B1220" } as const;

const values = [
  {
    title: "Garantie op wat draait",
    desc: "Minstens 80% van het werk loopt in de laatste twee weken echt door de agents. Lukt dat niet, dan krijg je je investering terug.",
  },
  {
    title: "Op je eigen systemen",
    desc: "Geen migratie, geen nieuwe software leren. We bouwen op de tools die je nu al gebruikt.",
  },
  {
    title: "Gebruikt, anders telt het niet",
    desc: "Een agent die niemand gebruikt, bespaart nul uur. We bouwen in de systemen die je team al opent, en we leren je mensen ermee werken, ook met een cursus bij jullie op locatie.",
  },
  {
    title: "Zekerheid zonder einddatum",
    desc: "Je gebruikt wat we bouwen onder een licentie zonder einddatum, die wij niet kunnen intrekken. Valt er bij ons iets weg, dan regelt de continuïteitsafspraak dat jouw agents blijven draaien.",
  },
];

const team = [
  {
    name: "Joran Tiemessen",
    photo: "/joran.jpeg",
    role: "Mede-oprichter",
    tagline: "Sales & AI-strategie",
    bio: "Joran voert het eerste gesprek en zoekt met je uit waar het werk zit dat eruit kan. Hij vertaalt je doelen naar een plan met agents, rekent uit wat het oplevert en is je aanspreekpunt van de eerste call tot alles draait.",
  },
  {
    name: "Jesper Tiemessen",
    photo: "/jesper.jpeg",
    role: "Mede-oprichter",
    tagline: "Forward Deployed Engineer",
    bio: "Jesper bouwt bij de klant zelf. Als forward deployed engineer duikt hij in je processen en systemen, bouwt de agents op je eigen mail, CRM en boekhouding, en blijft tot ze draaien op je echte werk. Daarna zet hij de bewaking erop, zodat een storing bij ons binnenkomt voordat jij hem merkt.",
  },
];

export default function AboutPage() {
  return (
    <main className="relative demo-rebrand">
      <JsonLd data={breadcrumbs([{ name: "Over ons", path: "/about" }])} />
      <NavbarDemo />

      <section className="relative pt-36 pb-12 md:pt-44 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="label-mono mb-6" style={{ color: "#3474A0" }}>Over Touch AI</div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.035em] leading-[1.05] mb-7" style={KOP}>
            Twee broers die AI-agents bouwen voor het MKB.
          </h1>
          <p className="text-lg md:text-xl text-gray-500 leading-[1.7] max-w-3xl">
            Touch AI is van Joran en Jesper Tiemessen, uit Amersfoort. We bouwen AI-agents die terugkerend werk overnemen bij Nederlandse MKB-bedrijven van 10 tot 100 man, op de systemen die ze al gebruiken. Ze draaien nu onder andere bij MethaPlanet en LeaseToppers. Je eerste agent draait op dag 10. Werkt het niet binnen 30 dagen, dan krijg je je investering terug en blijven de agents staan.
          </p>
        </div>
      </section>

      <section className="relative py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white/85 border border-gray-100 p-8 md:p-12 shadow-[0_20px_60px_-30px_rgba(11,18,32,0.25)]">
            <div className="label-mono mb-4" style={{ color: "#4A8EBB" }}>Ons verhaal</div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-[-0.03em] mb-6" style={KOP}>
              Waarom we Touch AI zijn begonnen
            </h2>
            <div className="space-y-5 text-gray-600 text-[17px] leading-[1.8]">
              <p>
                We zagen bij bedrijven om ons heen steeds hetzelfde werk terugkomen. Mails die met de hand worden overgetypt, offertes die uren kosten, stukken waar iemand achteraan moet. Dat werk moet gebeuren, het helpt alleen niemand vooruit.
              </p>
              <p>
                Wat er aan AI werd aangeboden, waren vooral rapporten en losse tools die na een maand niemand meer opent. Wij bouwen de agent die het werk overneemt, leren je team ermee werken, op je eigen systemen, en houden in de gaten of hij blijft draaien. Daar zit een garantie aan.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="label-mono mb-4" style={{ color: "#3474A0" }}>Principes</div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] mb-12" style={KOP}>Waar we in geloven</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((v, i) => (
              <li key={v.title} className="rounded-2xl bg-white border border-gray-100 p-7">
                <div className="label-mono mb-4" style={{ color: "#4A8EBB" }}>0{i + 1}</div>
                <h3 className="text-[19px] font-bold tracking-[-0.02em] mb-2" style={KOP}>{v.title}</h3>
                <p className="text-[15px] text-gray-500 leading-[1.7]">{v.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="label-mono mb-4" style={{ color: "#3474A0" }}>Het team</div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] mb-4" style={KOP}>Het team</h2>
          <p className="text-lg text-gray-500 leading-[1.7] max-w-2xl mb-12">
            Klein en hands-on. Je werkt direct met de twee mensen die je agents ontwerpen en bouwen.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {team.map((member) => (
              <div key={member.name} className="rounded-3xl bg-white border border-gray-100 p-7 md:p-9 flex flex-col gap-6">
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-100">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      width={160}
                      height={160}
                      className="w-full h-full object-cover object-[center_18%]"
                    />
                  </div>
                  <div>
                    <div className="label-mono" style={{ color: "#8A94A6" }}>{member.role}</div>
                    <h3 className="text-2xl font-bold tracking-[-0.02em] mt-1" style={KOP}>{member.name}</h3>
                    <div className="text-sm font-semibold mt-0.5" style={{ color: "#4A8EBB" }}>{member.tagline}</div>
                  </div>
                </div>
                <p className="text-gray-600 leading-[1.75] text-base">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.035em] leading-[1.05]" style={KOP}>Plan het gesprek</h2>
          <p className="text-lg text-gray-500 leading-[1.7] mt-6 max-w-xl mx-auto">
            Daarna weet je welke processen eruit kunnen en wat ze je nu kosten. Binnen vijf werkdagen heb je gratis je implementatieplan, ook als je daarna niet met ons verder gaat.
          </p>
          <div className="mt-10 flex items-center justify-center gap-3">
            <WijsNaar kant="links">
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-white font-semibold text-base"
              style={{ background: "linear-gradient(135deg, #6EADD4 0%, #4A8EBB 100%)", boxShadow: "0 6px 20px rgba(110,173,212,0.40)" }}
            >
              Plan het gesprek
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            </WijsNaar>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
