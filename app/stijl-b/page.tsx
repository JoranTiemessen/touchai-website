import type { Metadata } from "next";
import Image from "next/image";

// Stijlrichting B, "Bewijs eerst". Alleen voor de stijlkeuze (S1), noindex, niet in de sitemap.

export const metadata: Metadata = {
  title: "Stijlrichting B",
  robots: { index: false, follow: false },
};

const CAL_URL = "https://calendly.com/joran-touchaiagency/30min";

const cases = [
  {
    naam: "LeaseToppers",
    sector: "Zakelijke autolease",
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

export default function StijlB() {
  return (
    <div
      className="bg-[#F2F5F7] text-[#162A3B]"
      style={{ fontFamily: "var(--f-sans)", ["--f-sans" as string]: "'Public Sans', system-ui, sans-serif", ["--f-serif" as string]: "'Newsreader', Georgia, serif" }}
    >
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Public+Sans:wght@400;500;600&display=swap" />
      <header className="mx-auto flex max-w-[1120px] items-center justify-between px-6 py-7 lg:px-10">
        <a href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="" width={34} height={30} />
          <span className="text-[16px] font-semibold">Touch AI Agency</span>
        </a>
        <nav className="hidden items-center gap-8 text-[15px] text-[#465A6B] md:flex">
          <a href="#cases" className="hover:text-[#162A3B]">Klanten</a>
          <a href="#garantie" className="hover:text-[#162A3B]">Garantie</a>
          <a href="/about" className="hover:text-[#162A3B]">Over ons</a>
          <a href="/blog" className="hover:text-[#162A3B]">Blog</a>
        </nav>
        <a
          href={CAL_URL}
          className="border-b-2 border-[#2B6A93] pb-0.5 text-[15px] font-semibold text-[#2B6A93] hover:border-[#162A3B] hover:text-[#162A3B]"
        >
          Plan een gesprek
        </a>
      </header>

      <main>
        <section className="mx-auto max-w-[1120px] px-6 pb-16 pt-12 lg:px-10 lg:pb-24 lg:pt-20">
          <h1
            className="max-w-[20ch] text-[42px] font-normal leading-[1.08] tracking-[-0.015em] sm:text-[64px]"
            style={{ fontFamily: "var(--f-serif)" }}
          >
            LeaseToppers, MethaPlanet en Nextwork laten hun terugkerende werk door onze agents doen.
          </h1>
          <div className="mt-10 grid gap-10 border-t border-[#C9D3DA] pt-8 md:grid-cols-[1.3fr_1fr] md:gap-16">
            <p className="max-w-[54ch] text-[18px] leading-[1.65] text-[#465A6B]">
              Aanvragen, offertes, facturen, opvolging. Wij bouwen de agents die dat overnemen, op de systemen die je al
              gebruikt. Je eerste agent draait op dag 10. Werkt het niet binnen 30 dagen, dan krijg je je investering
              terug en blijven de agents staan.
            </p>
            <div className="flex items-start gap-4">
              <div className="flex -space-x-3">
                {["/jesper.jpeg", "/joran.jpeg"].map((src) => (
                  <div key={src} className="relative h-16 w-16 overflow-hidden rounded-full ring-4 ring-[#F2F5F7]">
                    <Image src={src} alt="" fill sizes="64px" className="object-cover object-top" priority />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-[15px] leading-[1.5] text-[#162A3B]">
                  Jesper en Joran Tiemessen. Je eerste gesprek is met Joran, en we bouwen zelf.
                </p>
                <a
                  href={CAL_URL}
                  className="mt-4 inline-block rounded-sm bg-[#162A3B] px-5 py-3 text-[15px] font-medium text-white hover:bg-[#2B6A93] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B6A93]"
                >
                  Plan een gesprek van 30 minuten
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="cases" className="bg-white">
          <div className="mx-auto max-w-[1120px] px-6 py-20 lg:px-10 lg:py-24">
            <h2 className="text-[32px] font-normal tracking-[-0.01em] sm:text-[40px]" style={{ fontFamily: "var(--f-serif)" }}>
              Wat we voor ze bouwden
            </h2>
            <div className="mt-12 grid gap-px bg-[#DCE3E8] md:grid-cols-3">
              {cases.map((c) => (
                <article key={c.naam} className="flex flex-col bg-white py-7 md:p-8">
                  <span className="text-[30px] leading-none tracking-[-0.01em]" style={{ fontFamily: "var(--f-serif)" }}>
                    {c.naam}
                  </span>
                  <span className="mt-2 text-[14px] text-[#6A7C8B]">{c.sector}</span>
                  <p className="mt-6 flex-1 text-[16px] leading-[1.65] text-[#465A6B]">{c.gebouwd}</p>
                  <a href="#" className="mt-8 text-[15px] font-semibold text-[#2B6A93] underline underline-offset-4 hover:text-[#162A3B]">
                    Lees de case
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="garantie" className="mx-auto max-w-[1120px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-[62ch]">
            <h2 className="text-[32px] font-normal leading-[1.15] sm:text-[40px]" style={{ fontFamily: "var(--f-serif)" }}>
              Werkt het niet, dan krijg je je geld terug.
            </h2>
            <div className="mt-7 space-y-5 text-[18px] leading-[1.7] text-[#465A6B]">
              <p>
                We nemen maximaal twee nieuwe projecten per maand aan. Zo bouwen we jouw agents zelf, met de tijd die
                ervoor nodig is.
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
