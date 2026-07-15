import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/layout/Container";
import CtaBanner from "@/components/layout/CtaBanner";
import { PRINCIPLES } from "@/lib/constants";
import { Check } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "About — Connecting Manufacturing With Modern Institutions",
  description:
    "Learn how UniformDirect is being built to connect garment manufacturing in Bangladesh with international schools in the Middle East.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Connecting manufacturing with modern institutions"
        description="UniformDirect began with a simple observation: institutions do not merely need uniforms — they need a reliable programme for designing, sourcing, sizing, ordering and replenishing them."
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl space-y-6 text-base leading-relaxed text-slate sm:text-lg">
          <p>
            Bangladesh is one of the world&rsquo;s leading garment-manufacturing
            centres, with deep experience in producing quality textiles at
            scale. At the same time, independent international schools are
            opening across the Middle East, often without an established,
            reliable uniform supplier to turn to.
          </p>
          <p>
            UniformDirect is being built to close that gap — not by simply
            supplying garments, but by coordinating design, sizing, ordering,
            inventory and delivery as one programme. Technology plays a
            role, but as an operational tool that removes friction, not as a
            headline feature.
          </p>
          <p>
            Our ambition is to serve schools first, and to extend the same
            approach to other uniformed institutions — healthcare,
            hospitality and corporate teams — over time.
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr,1.2fr]">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-teal">
              Founder
            </p>
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
              Abir M
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate sm:text-base">
              Abir is developing UniformDirect to connect Bangladesh&rsquo;s
              garment-manufacturing capability with the needs of modern
              institutions in the Middle East. The company is currently
              speaking with school leaders, operators and procurement teams
              to shape its initial service.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
              Company principles
            </h2>
            <ul className="mt-6 space-y-4">
              {PRINCIPLES.map((principle) => (
                <li key={principle} className="flex items-start gap-3">
                  <Check size={18} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                  <span className="text-sm text-ink sm:text-base">{principle}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Want to help shape the UniformDirect service?"
        description="We are speaking with school leaders and operations teams as part of our initial development."
      />
    </>
  );
}
