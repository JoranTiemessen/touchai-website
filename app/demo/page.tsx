import type { Metadata } from "next";
import NavbarDemo from "@/components/demo/NavbarDemo";
import HeroDemo from "@/components/demo/HeroDemo";
import AgentTrio from "@/components/demo/AgentTrio";
import TrustDemo from "@/components/demo/TrustDemo";
import KetenAgent from "@/components/demo/KetenAgent";
import KlantCases from "@/components/demo/KlantCases";
import Diensten from "@/components/demo/Diensten";
import HowItWorks from "@/components/HowItWorks";
import ResultsDemo from "@/components/demo/ResultsDemo";
import Pricing from "@/components/Pricing";
import FaqDemo from "@/components/demo/FaqDemo";
import BlogDemo from "@/components/demo/BlogDemo";
import Advisors from "@/components/Advisors";
import FinalCtaDemo from "@/components/demo/FinalCtaDemo";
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
      <NavbarDemo />
      <HeroDemo />
      <TrustDemo />
      <Reveal><KetenAgent /></Reveal>
      <Diensten />
      <Reveal><KlantCases /></Reveal>
      <Reveal><HowItWorks /></Reveal>
      <Reveal><ResultsDemo /></Reveal>
      <Reveal><Pricing /></Reveal>
      <Reveal><FaqDemo /></Reveal>
      <Reveal><Advisors /></Reveal>
      <Reveal><BlogDemo /></Reveal>
      <AgentTrio />
      <Reveal><FinalCtaDemo /></Reveal>
      <Footer />
      <StickyCta />
      <AgentRail />
    </main>
  );
}
