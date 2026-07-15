import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/layout/Container";
import CtaBanner from "@/components/layout/CtaBanner";
import { HOW_IT_WORKS_STAGES } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "How It Works — From Understanding to Ongoing Support",
  description:
    "See the six-stage process UniformDirect is designing: understand, design, sample, produce, launch and support.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="A structured process, from first conversation to ongoing support"
        description="Every institution is different. This is the proposed process UniformDirect is designing to take a school from initial conversation to a running uniform programme."
        crumbs={[{ label: "Home", href: "/" }, { label: "How It Works" }]}
      />

      <section className="py-20 sm:py-28">
        <Container>
          <ol className="relative space-y-10 border-l border-line pl-8 sm:pl-10">
            {HOW_IT_WORKS_STAGES.map((stage) => (
              <li key={stage.id} className="relative">
                <span
                  className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full border border-line bg-white font-display text-xs font-medium text-teal sm:-left-[49px]"
                  aria-hidden="true"
                >
                  {stage.number}
                </span>
                <h2 className="font-display text-xl font-medium text-ink sm:text-2xl">
                  {stage.title}
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate sm:text-base">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBanner
        title="Want to see how this would apply to your institution?"
        description="Discuss your current uniform arrangement with UniformDirect and explore what a managed programme could look like."
      />
    </>
  );
}
