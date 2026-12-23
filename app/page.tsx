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

// Homepage in het goedgekeurde ontwerp (S1, tag ontwerp-akkoord-2026-12-23).
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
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
