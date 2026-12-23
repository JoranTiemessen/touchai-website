import type { Metadata } from "next";
import VideoTestimonial from "@/components/VideoTestimonial";

// Testroute voor S5: noindex, niet in de sitemap. Wordt verwijderd zodra de echte video in de cases staat.
export const metadata: Metadata = { title: "Videotest", robots: { index: false, follow: false } };

export default function VideoTest() {
  return (
    <main className="mx-auto max-w-[760px] space-y-16 px-6 py-16">
      <section id="met-video">
        <h2 className="mb-4 text-xl font-semibold">Met test-ID (publieke video)</h2>
        <VideoTestimonial
          youtubeId="aqz-KE-bpKQ"
          naam="Testvideo"
          citaat="Testcitaat voor de opbouw van het blok."
          titel="Testvideo voor het videoblok"
          beschrijving="Publieke testvideo om het videoblok te controleren."
          uploadDatum="2014-11-10"
        />
      </section>
      <section id="zonder-video">
        <h2 className="mb-4 text-xl font-semibold">Zonder ID, alleen citaat</h2>
        <VideoTestimonial naam="Testpersoon" citaat="Alleen een citaat, geen video." />
      </section>
      <section id="leeg">
        <h2 className="mb-4 text-xl font-semibold">Zonder ID en zonder citaat (moet leeg zijn)</h2>
        <VideoTestimonial naam="Niemand" />
      </section>
    </main>
  );
}
