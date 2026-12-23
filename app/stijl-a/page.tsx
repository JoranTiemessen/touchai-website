import type { Metadata } from "next";
import Image from "next/image";

// Stijlrichting A, "Twee mensen, één lijn". Alleen voor de stijlkeuze (S1), noindex, niet in de sitemap.

export const metadata: Metadata = {
  title: "Stijlrichting A",
  robots: { index: false, follow: false },
};

const CAL_URL = "https://calendly.com/joran-touchaiagency/30min";

const cases = [
  {
    naam: "LeaseToppers",
    sector: "Zakelijke autolease, Bunnik",
    gebouwd:
      "Elke leaseaanvraag komt vanzelf binnen en wordt op compleetheid gecheckt. De klant krijgt de vraag om zijn IB-aangiftes al voordat Harry de aanvraag opent.",
  },
  {
    naam: "MethaPlanet",
    sector: "Groen gas",
    gebouwd:
      "METIS, de assistent van het team: ordent de mail, zet opdrachten uit en houdt bronnen en landen bij die voor hun projecten tellen.",
  },
  {
    naam: "Nextwork",
    sector: "Recruitmentmarketing",
    gebouwd: "Tekst volgt van Jesper.",
  },
];

export default function StijlA() {
  return (
    <div className="bg-white text-[#13293D]" style={{ fontFamily: "'Schibsted Grotesk', system-ui, sans-serif" }}>
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700&display=swap" />
      <header className="mx-auto flex max-w-[1180px] items-center justify-between px-6 py-6 lg:px-10">
        <a href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="" width={36} height={31} />
          <span className="text-[17px] font-semibold tracking-[-0.01em]">Touch AI</span>
        </a>
        <nav className="hidden items-center gap-8 text-[15px] text-[#3F5466] md:flex">
          <a href="#cases" className="hover:text-[#13293D]">Klanten</a>
          <a href="#aanpak" className="hover:text-[#13293D]">Aanpak</a>
          <a href="/about" className="hover:text-[#13293D]">Over ons</a>
          <a href="/blog" className="hover:text-[#13293D]">Blog</a>
        </nav>
        <a
          href={CAL_URL}
          className="rounded-md bg-[#1F5A80] px-4 py-2.5 text-[15px] font-medium text-white hover:bg-[#184a6a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A80]"
        >
          Plan een gesprek
        </a>
      </header>

      <main>
        <section className="mx-auto grid max-w-[1180px] gap-12 px-6 pb-20 pt-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-10 lg:pb-28 lg:pt-16">
          <div className="flex flex-col justify-center">
            <h1 className="max-w-[14ch] text-[44px] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[60px]">
              Het werk dat elke week terugkomt, doen onze agents.
            </h1>
            <p className="mt-7 max-w-[52ch] text-[18px] leading-[1.6] text-[#3F5466]">
              Aanvragen, offertes, facturen, opvolging. Wij bouwen de agents die dat overnemen, op de systemen die je al
              gebruikt. Je eerste agent draait op dag 10. Werkt het niet binnen 30 dagen, dan krijg je je investering
              terug en blijven de agents staan.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href={CAL_URL}
                className="rounded-md bg-[#1F5A80] px-6 py-3.5 text-[16px] font-medium text-white hover:bg-[#184a6a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A80]"
              >
                Plan een gesprek van 30 minuten
              </a>
              <span className="text-[15px] text-[#5B6E7E]">Je spreekt Joran, een van de twee oprichters.</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 self-end">
            {[
              { src: "/jesper.jpeg", naam: "Jesper Tiemessen", rol: "Bouwt de agents" },
              { src: "/joran.jpeg", naam: "Joran Tiemessen", rol: "Jouw eerste gesprek" },
            ].map((p) => (
              <figure key={p.naam}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#EEF0F1]">
                  <Image src={p.src} alt={p.naam} fill sizes="(min-width:1024px) 260px, 45vw" className="object-cover object-top" priority />
                </div>
                <figcaption className="mt-3">
                  <span className="block text-[15px] font-semibold">{p.naam}</span>
                  <span className="block text-[14px] text-[#5B6E7E]">{p.rol}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="cases" className="border-t border-[#DCE2E6] bg-[#F4F6F7]">
          <div className="mx-auto max-w-[1180px] px-6 py-20 lg:px-10 lg:py-24">
            <h2 className="text-[30px] font-semibold tracking-[-0.02em] sm:text-[36px]">Voor wie we nu bouwen</h2>
            <ul className="mt-10 divide-y divide-[#DCE2E6] border-y border-[#DCE2E6]">
              {cases.map((c) => (
                <li key={c.naam} className="grid gap-2 py-7 md:grid-cols-[220px_1fr_auto] md:items-baseline md:gap-10">
                  <div>
                    <span className="block text-[22px] font-semibold tracking-[-0.01em]">{c.naam}</span>
                    <span className="block text-[14px] text-[#5B6E7E]">{c.sector}</span>
                  </div>
                  <p className="max-w-[60ch] text-[17px] leading-[1.6] text-[#3F5466]">{c.gebouwd}</p>
                  <a href="#" className="text-[15px] font-medium text-[#1F5A80] underline-offset-4 hover:underline">
                    Lees de case
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="aanpak" className="mx-auto max-w-[1180px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <h2 className="text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[36px]">
              Werkt het niet, dan krijg je je geld terug.
            </h2>
            <div className="max-w-[60ch] space-y-5 text-[18px] leading-[1.65] text-[#3F5466]">
              <p>
                We nemen maximaal twee nieuwe projecten per maand aan. Zo bouwen we jouw agents zelf, met
                de tijd die ervoor nodig is.
              </p>
              <p>
                In het eerste gesprek kijken we waar het werk zit dat elke week terugkomt. Op dag 10 draait je eerste
                agent op je eigen werk. Binnen 30 dagen draait de rest. Werkt het dan niet, dan krijg je je investering
                terug en blijven de agents gewoon staan.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
