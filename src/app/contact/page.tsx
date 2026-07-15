import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/layout/Container";
import ContactForm from "@/components/forms/ContactForm";
import { CONTACT_EMAIL, BOOKING_URL } from "@/lib/constants";
import { Mail, CalendarDays, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Contact UniformDirect",
  description:
    "Get in touch with UniformDirect to discuss your institution's uniform programme, ask a question, or join the pilot programme.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your uniform programme"
        description="Whether you have a question, want to discuss a pilot, or are reviewing your current supplier, we would like to hear from you."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr,1.4fr]">
          <div className="space-y-6">
            <div className="rounded-2xl border border-line bg-white p-6">
              <Mail size={20} className="text-teal" aria-hidden="true" />
              <h2 className="mt-3 text-sm font-semibold text-ink">Email</h2>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="focus-ring mt-1 block rounded text-sm text-slate hover:text-teal"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            {BOOKING_URL && (
              <div className="rounded-2xl border border-line bg-white p-6">
                <CalendarDays size={20} className="text-teal" aria-hidden="true" />
                <h2 className="mt-3 text-sm font-semibold text-ink">
                  Book a discovery call
                </h2>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring mt-1 block rounded text-sm text-slate hover:text-teal"
                >
                  Choose a time that suits you
                </a>
              </div>
            )}

            <div className="rounded-2xl border border-line bg-white p-6">
              <MapPin size={20} className="text-teal" aria-hidden="true" />
              <h2 className="mt-3 text-sm font-semibold text-ink">Where we operate</h2>
              <p className="mt-1 text-sm text-slate">
                Serving institutions across the Middle East, with
                manufacturing partnerships in Bangladesh.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-white p-6">
              <Clock size={20} className="text-teal" aria-hidden="true" />
              <h2 className="mt-3 text-sm font-semibold text-ink">Response time</h2>
              <p className="mt-1 text-sm text-slate">
                As a small, pre-launch team, we aim to respond as promptly as
                we can, typically within a few working days.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <h2 className="font-display text-xl font-medium text-ink">
              Send us a message
            </h2>
            <p className="mt-2 text-sm text-slate">
              Prefer a structured pilot conversation? Visit the{" "}
              <a href="/pilot-programme" className="focus-ring rounded text-teal underline underline-offset-2">
                Pilot Programme
              </a>{" "}
              page instead.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
