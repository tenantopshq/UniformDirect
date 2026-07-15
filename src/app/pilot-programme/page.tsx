import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/layout/Container";
import PilotForm from "@/components/forms/PilotForm";
import { PILOT_NEXT_STEPS } from "@/lib/constants";
import { Check } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Pilot Programme — Become an Early UniformDirect Partner",
  description:
    "UniformDirect is validating its service with a small number of international schools. Learn who should apply and what the pilot conversation covers.",
  path: "/pilot-programme",
});

const WHO_SHOULD_APPLY = [
  "New schools preparing to open",
  "Schools reviewing their uniform supplier",
  "Schools experiencing stock or sizing problems",
  "Schools seeking better parent ordering",
  "Institutions interested in modernising uniform operations",
];

const CONVERSATION_TOPICS = [
  "Current supply model",
  "Product range",
  "Student numbers",
  "Parent ordering",
  "Stock management",
  "Common complaints",
  "Supplier review timeline",
  "Technology and sizing requirements",
];

export default function PilotProgrammePage() {
  return (
    <>
      <PageHero
        eyebrow="Pilot programme"
        title="Become an early UniformDirect pilot partner"
        description="UniformDirect is currently validating the service with selected international schools and institutions. Pilot partners help shape the design, sizing, ordering and fulfilment approach from the start."
        crumbs={[{ label: "Home", href: "/" }, { label: "Pilot Programme" }]}
      />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-7">
            <h2 className="font-display text-xl font-medium text-ink">
              Who should apply
            </h2>
            <ul className="mt-4 space-y-3">
              {WHO_SHOULD_APPLY.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check size={16} className="mt-1 shrink-0 text-teal" aria-hidden="true" />
                  <span className="text-sm text-ink">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-white p-7">
            <h2 className="font-display text-xl font-medium text-ink">
              What the pilot conversation covers
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {CONVERSATION_TOPICS.map((item) => (
                <li key={item} className="text-sm text-ink/80">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
            What happens next
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {PILOT_NEXT_STEPS.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-line p-5">
                <span className="font-display text-sm text-sand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-sm font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
            Submit your interest
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">
            Share a few details about your institution and we will be in
            touch to arrange an introductory call.
          </p>
          <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
            <PilotForm />
          </div>
        </Container>
      </section>
    </>
  );
}
