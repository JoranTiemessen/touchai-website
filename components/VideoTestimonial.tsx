"use client";
import { useState } from "react";

// Klantvideo met lichte YouTube-embed: tot de klik laadt er niets van YouTube (geen script, geen iframe, geen thumbnail).
// Zonder youtubeId toont het blok alleen het citaat; zonder citaat en zonder video rendert het niets.
export type VideoTestimonialProps = {
  youtubeId?: string;
  poster?: string; // pad in public/, bijv. "/video/sander-poster.jpg"
  naam: string; // wie er spreekt, bijv. "Sander, Nextwork"
  citaat?: string;
  titel?: string; // voor VideoObject
  beschrijving?: string; // voor VideoObject
  uploadDatum?: string; // ISO-datum van de YouTube-upload, voor VideoObject
};

const SITE = "https://www.touchaiagency.com";

export function videoObjectJsonLd(p: VideoTestimonialProps) {
  if (!p.youtubeId) return null;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: p.titel ?? `${p.naam} over Touch AI`,
    description: p.beschrijving ?? p.citaat ?? `${p.naam} vertelt wat de agents van Touch AI opleverden.`,
    thumbnailUrl: [p.poster ? `${SITE}${p.poster}` : `https://i.ytimg.com/vi/${p.youtubeId}/hqdefault.jpg`],
    uploadDate: p.uploadDatum,
    embedUrl: `https://www.youtube-nocookie.com/embed/${p.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${p.youtubeId}`,
  };
}

export default function VideoTestimonial(p: VideoTestimonialProps) {
  const [speelt, setSpeelt] = useState(false);
  if (!p.youtubeId && !p.citaat) return null;
  const ld = videoObjectJsonLd(p);

  return (
    <figure className="w-full">
      {p.youtubeId && (
        <div className="relative aspect-video w-full overflow-hidden rounded-md bg-[#1d2b38]">
          {speelt ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${p.youtubeId}?autoplay=1&rel=0`}
              title={p.titel ?? `Video: ${p.naam}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setSpeelt(true)}
              className="group absolute inset-0 flex h-full w-full items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label={`Speel de video van ${p.naam} af`}
            >
              {p.poster && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.poster} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              )}
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-md transition-transform group-hover:scale-105">
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#13293D" /></svg>
              </span>
            </button>
          )}
        </div>
      )}
      {p.citaat && (
        <blockquote className="mt-5 max-w-[60ch] text-[18px] leading-[1.6]">
          <p>&ldquo;{p.citaat}&rdquo;</p>
        </blockquote>
      )}
      <figcaption className="mt-2 text-[15px] opacity-75">{p.naam}</figcaption>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
    </figure>
  );
}
