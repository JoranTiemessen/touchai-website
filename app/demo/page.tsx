import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroDemo from "@/components/demo/HeroDemo";
import AgentTrio from "@/components/demo/AgentTrio";
import TrustSection from "@/components/TrustSection";
import KetenAgent from "@/components/demo/KetenAgent";
import Systemen from "@/components/Systemen";
import Cases from "@/components/Cases";
import NietDoen from "@/components/NietDoen";
import HowItWorks from "@/components/HowItWorks";
import Results from "@/components/Results";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import Advisors from "@/components/Advisors";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import StickyCta from "@/components/StickyCta";
import AgentRail from "@/components/demo/AgentRail";

// Demo voor Jesper (S1, ronde 2): huidige site, één achtergrond met puntjes, lopende agent.
// noindex en niet in de sitemap; wordt verwijderd zodra de keuze in de echte componenten zit.
export const metadata: Metadata = { title: "Demo", robots: { index: false, follow: false } };

export default function Demo() {
  return (
    <main className="relative demo-rebrand">
      <Navbar />
      <HeroDemo />
      <TrustSection />
      <Reveal><KetenAgent /></Reveal>
      <Reveal><Systemen /></Reveal>
      <Reveal><Cases /></Reveal>
      <Reveal><HowItWorks /></Reveal>
      <Reveal><Results /></Reveal>
      <Reveal><NietDoen /></Reveal>
      <Reveal><Pricing /></Reveal>
      <Reveal><Faq /></Reveal>
      <Reveal><Advisors /></Reveal>
      <AgentTrio />
      <Reveal><FinalCTA /></Reveal>
      <Footer />
      <StickyCta />
      <AgentRail />
    </main>
  );
}
