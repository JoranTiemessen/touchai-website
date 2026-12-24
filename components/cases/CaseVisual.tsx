"use client";

import { useEffect, useRef, useState } from "react";

// Getekende animaties per case, in de huisstijl. Geen echte klantdata, geen foto of gegenereerd beeld.
const BLAUW = "#4A8EBB";
const LICHT = "#6EADD4";
const DONKER = "#0B1220";
const DIEP = "#2A5E83";
const ROOD = "#E25C5C";

function Agent({ x, y, s = 1, d = 0 }: { x: number; y: number; s?: number; d?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1="0" y1="-15" x2="0" y2="-10" stroke={DIEP} strokeWidth="1.8" strokeLinecap="round" />
      <circle className="cv-lamp" style={{ animationDelay: `${d}s` }} cx="0" cy="-16" r="2.2" fill={LICHT} />
      <rect x="-10" y="-10" width="20" height="16" rx="5" fill={BLAUW} />
      <rect x="-7" y="-6" width="14" height="7" rx="3" fill={DONKER} />
      <circle cx="-3.2" cy="-2.5" r="1.4" fill="#BFE3F7" />
      <circle cx="3.2" cy="-2.5" r="1.4" fill="#BFE3F7" />
    </g>
  );
}

function Vinkje({ x, y, d, r = 9 }: { x: number; y: number; d: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="cv-vink" style={{ animationDelay: `${d}s` }}>
        <circle r={r} fill={BLAUW} />
        <path d={`M${-r * 0.4} 0 l${r * 0.28} ${r * 0.3} l${r * 0.55} ${-r * 0.6}`} stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

function Brein() {
  const teams = ["Mail", "Kennis", "Markt", "Financiën", "Projecten"];
  const R = 128;
  const dots: JSX.Element[] = [];
  for (let i = 0; i < 140; i++) {
    const a = i * 2.39996;
    const r = 48 * Math.sqrt(i / 140);
    dots.push(<circle key={i} cx={240 + r * Math.cos(a)} cy={180 + r * Math.sin(a)} r={1.6} fill={i % 7 === 0 ? BLAUW : "#9FB8CC"} className="cv-dot" style={{ animationDelay: `${(i % 20) * 0.12}s` }} />);
  }
  return (
    <svg viewBox="40 30 400 300" className="w-full h-auto" role="img" aria-label="Eén brein in het midden met teams van agents eromheen die samenwerken">
      {teams.map((t, i) => {
        const a = (-90 + i * 72) * (Math.PI / 180);
        const x = 240 + R * Math.cos(a);
        const y = 180 + R * Math.sin(a);
        return (
          <g key={t}>
            <line x1="240" y1="180" x2={x} y2={y} stroke={LICHT} strokeWidth="1.5" strokeDasharray="3 5" className="cv-stroom" />
            <circle r="3" fill={BLAUW} className="cv-puls" style={{ offsetPath: `path("M${x} ${y} L240 180")`, animationDelay: `${i * 0.5}s` } as React.CSSProperties} />
            {[-26, 0, 26].map((dx, k) => (
              <Agent key={k} x={x + dx} y={y + (k === 1 ? -6 : 4)} s={0.85} d={i * 0.3 + k * 0.4} />
            ))}
            <text x={x} y={y + 30} textAnchor="middle" className="cv-label">{t}</text>
          </g>
        );
      })}
      <circle cx="240" cy="180" r="58" fill="#fff" stroke="#DCE8F2" />
      {dots}
      <text x="240" y="252" textAnchor="middle" className="cv-label" style={{ fill: DIEP }}>Eén brein</text>
    </svg>
  );
}

function Band() {
  const stations = ["Binnen", "Compleet", "Kredietcheck", "Klaar voor CRM"];
  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label="Een aanvraag schuift langs vier stations en krijgt bij elk station een vinkje">
      <rect x="20" y="196" width="440" height="10" rx="5" fill="#E2ECF6" />
      <rect x="20" y="196" width="440" height="10" rx="5" fill="url(#cv-band)" className="cv-bandloop" />
      <defs>
        <pattern id="cv-band" width="20" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#D3E2EE" />
        </pattern>
      </defs>
      {stations.map((s, i) => {
        const x = 70 + i * 113;
        return (
          <g key={s}>
            <Agent x={x} y={100} s={1.25} d={i * 0.4} />
            <text x={x} y={238} textAnchor="middle" className="cv-label">{s}</text>
            <Vinkje x={x} y={132} d={0.6 + i * 1.1} />
          </g>
        );
      })}
      <g className="cv-kaart">
        <rect x="-34" y="150" width="68" height="44" rx="8" fill="#fff" stroke="#CFDDEA" />
        <rect x="-24" y="160" width="36" height="5" rx="2.5" fill={DONKER} opacity="0.75" />
        <rect x="-24" y="171" width="48" height="4" rx="2" fill="#C9D6E2" />
        <rect x="-24" y="180" width="30" height="4" rx="2" fill="#C9D6E2" />
      </g>
      <text x="410" y="282" textAnchor="middle" className="cv-label cv-eind" style={{ fill: BLAUW }}>Klaar voor Harry</text>
    </svg>
  );
}

function Factuur() {
  return (
    <svg viewBox="0 0 480 320" className="w-full h-auto" role="img" aria-label="Een werkbon klikt op een factuur, het bedrag wordt gecontroleerd en de herinneringen lopen tot de factuur betaald is">
      <g>
        <rect x="150" y="24" width="180" height="200" rx="12" fill="#fff" stroke="#CFDDEA" />
        <text x="168" y="52" className="cv-label" style={{ fill: DONKER }}>Factuur</text>
        <rect x="168" y="66" width="120" height="5" rx="2.5" fill="#C9D6E2" />
        <rect x="168" y="78" width="90" height="5" rx="2.5" fill="#C9D6E2" />
        <rect x="168" y="150" width="144" height="1" fill="#E2ECF6" />
        <text x="168" y="176" className="cv-label">Bedrag</text>
        <rect x="246" y="166" width="48" height="12" rx="4" fill="#E2ECF6" />
        <Vinkje x={306} y={172} d={1.6} r={8} />
      </g>
      <g className="cv-werkbon">
        <rect x="160" y="94" width="160" height="44" rx="8" fill="#F3F8FC" stroke={LICHT} />
        <text x="174" y="113" className="cv-label" style={{ fill: DIEP }}>Werkbon</text>
        <rect x="174" y="122" width="100" height="4" rx="2" fill="#BFD3E3" />
      </g>
      <Agent x={92} y={118} s={1.3} d={0} />
      <rect x="60" y="262" width="360" height="2" fill="#E2ECF6" />
      {[["Dag 14", 140], ["Dag 28", 240], ["Dag 42", 340]].map(([t, x], i) => (
        <g key={t as string}>
          <circle cx={x as number} cy={263} r="7" fill="#fff" stroke={LICHT} strokeWidth="2" />
          <circle cx={x as number} cy={263} r="4" fill={BLAUW} className="cv-vink" style={{ animationDelay: `${2.4 + i * 0.7}s` }} />
          <text x={x as number} y={292} textAnchor="middle" className="cv-label">{t}</text>
        </g>
      ))}
      <g className="cv-stempel" transform="translate(398 212) rotate(-12)">
        <rect x="-48" y="-18" width="96" height="36" rx="8" fill="none" stroke={BLAUW} strokeWidth="3" />
        <text x="0" y="7" textAnchor="middle" style={{ fill: BLAUW, fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, fontSize: 18, letterSpacing: 2 }}>BETAALD</text>
      </g>
      <circle cx="60" cy="263" r="4" fill={ROOD} opacity="0.7" />
    </svg>
  );
}

export default function CaseVisual({ slug, klein = false }: { slug: string; klein?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [aan, setAan] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAan(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Beeld = slug === "methaplanet" ? Brein : slug === "leasetoppers" ? Band : Factuur;
  return (
    <div ref={ref} className={`case-visual ${aan ? "is-aan" : ""} ${klein ? "is-klein" : ""}`}>
      <Beeld />
    </div>
  );
}
