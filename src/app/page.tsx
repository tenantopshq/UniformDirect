import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import HeroVisual from "@/components/home/HeroVisual";
import TrustStrip from "@/components/home/TrustStrip";
import ProblemSection from "@/components/home/ProblemSection";
import SolutionSection from "@/components/home/SolutionSection";
import ManufacturingSection from "@/components/home/ManufacturingSection";
import SizingSection from "@/components/home/SizingSection";
import AudienceSection from "@/components/home/AudienceSection";
import BenefitsSection from "@/components/home/BenefitsSection";
import PilotSection from "@/components/home/PilotSection";
import FaqSection from "@/components/home/FaqSection";
import CtaBanner from "@/components/layout/CtaBanner";

export const metadata: Metadata = {
  title: "International School Uniform Programmes",
  description:
    "UniformDirect is developing a complete uniform service for independent international schools — manufacturing, design, intelligent sizing, parent ordering and fulfilment.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="weave-bg border-b border-line bg-ivory pb-16 pt-12 sm:pt-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-teal">
              Now validating with pilot schools
            </p>
            <h1 className="text-balance font-display text-4xl font-medium leading-[1.1] text-ink sm:text-5xl">
              A smarter way to source and manage uniforms
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
              UniformDirect is developing a complete uniform service for
              independent international schools—combining quality garment
              manufacturing, institution-specific design, intelligent size
              recommendations, parent ordering and reliable fulfilment.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/pilot-programme" variant="primary" showArrow>
                Discuss a Pilot
              </Button>
              <Button href="/how-it-works" variant="secondary">
                See How It Works
              </Button>
            </div>
          </div>
          <HeroVisual />
        </Container>
      </section>

      <TrustStrip />
      <ProblemSection />
      <SolutionSection />
      <ManufacturingSection />
      <SizingSection />
      <AudienceSection />
      <BenefitsSection />
      <PilotSection />
      <FaqSection />

      <CtaBanner
        title="Planning a new uniform programme or reviewing your current supplier?"
        description="Let's discuss how your institution currently manages design, sourcing, sizing, ordering and fulfilment."
      />
    </>
  );
}
