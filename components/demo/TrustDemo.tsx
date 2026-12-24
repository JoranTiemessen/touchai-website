export default function TrustDemo() {
  const companies: { name: string; logo: string; tight?: boolean; donker?: boolean; alleenLogo?: boolean }[] = [
    { name: "Bookmatch", logo: "/logos/bookmatch.png" },
    { name: "Savvy Moves", logo: "/logos/savvy-moves.svg" },
    { name: "Smart Promo Marketing", logo: "/logos/smartpromo.png" },
    { name: "RS Luxury Services", logo: "/logos/rsluxury.png", tight: true },
    { name: "Orion Hiring", logo: "/logos/orion.png" },
    { name: "MethaPlanet", logo: "/logos/methaplanet.png", alleenLogo: true },
    { name: "JT Schoonmaak", logo: "/logos/jt-schoonmaak.svg" },
    { name: "Shakeplus", logo: "/logos/shakeplus.png", donker: true, alleenLogo: true },
  ];

  const loop = [...companies, ...companies];

  return (
    <section
      className="relative py-14 border-y border-brand-100 overflow-hidden"
      style={{ background: "rgba(255,255,255,0.88)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="label-mono text-center text-gray-400 mb-10">
          Vertrouwd door vooruitstrevende bedrijven
        </p>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex w-max items-center gap-16 animate-marquee">
            {loop.map((c, i) => (
              <div
                key={`${c.name}-${i}`}
                className={`flex items-center ${c.tight ? "gap-1" : "gap-3"} shrink-0`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.logo}
                  alt={c.name}
                  loading="lazy"
                  decoding="async"
                  className="h-10 w-auto max-w-[150px] object-contain opacity-90 hover:opacity-100 transition duration-300"
                  style={c.donker ? { filter: "brightness(0) saturate(100%) invert(14%) sepia(18%) saturate(1500%) hue-rotate(180deg) brightness(92%)" } : undefined}
                />
                {!c.alleenLogo && <span
                  className="text-sm font-semibold tracking-wide text-gray-500"
                  style={{ fontFamily: "'Inter Tight', sans-serif" }}
                >
                  {c.name}
                </span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
