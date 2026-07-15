import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/layout/Container";
import { CONTACT_EMAIL } from "@/lib/constants";
import { AlertTriangle } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How UniformDirect collects, uses and protects information submitted through this website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Last updated: this is a placeholder policy for UniformDirect's pre-launch marketing website."
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <div className="mb-10 flex items-start gap-3 rounded-2xl border border-sand/40 bg-sand/10 p-5">
            <AlertTriangle size={20} className="mt-0.5 shrink-0 text-sand" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-ink">
              This is a placeholder policy for a pre-launch marketing website.
              It should be reviewed and finalised by qualified legal counsel
              before commercial launch.
            </p>
          </div>

          <div className="prose-content space-y-8 text-sm leading-relaxed text-slate sm:text-base">
            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Information submitted through forms
              </h2>
              <p className="mt-3">
                When you submit a contact or pilot programme enquiry, we
                collect the information you provide, such as your name, work
                email, organisation, role, and details about your
                institution&rsquo;s uniform arrangement. This information is
                used only to respond to your enquiry and evaluate potential
                pilot partnerships.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Contact details
              </h2>
              <p className="mt-3">
                We use the contact details you provide to communicate with
                you about your enquiry, our pilot programme, and, where
                relevant, our proposed services. We do not sell contact
                details to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">Cookies</h2>
              <p className="mt-3">
                This website may use a small number of essential cookies
                required for the site to function correctly. We do not use
                cookies for advertising.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Basic analytics
              </h2>
              <p className="mt-3">
                We may use privacy-conscious analytics to understand overall
                website usage, such as which pages are viewed. This data is
                used in aggregate and is not used to identify individuals.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Email communication
              </h2>
              <p className="mt-3">
                Submitting a form on this website may result in a
                confirmation email and follow-up correspondence relating to
                your enquiry or pilot interest.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Data retention
              </h2>
              <p className="mt-3">
                We retain enquiry and pilot programme submissions for as long
                as reasonably necessary to respond to your enquiry and
                evaluate a potential partnership, or until you ask us to
                delete it.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Third-party service providers
              </h2>
              <p className="mt-3">
                We use third-party service providers, such as our email
                delivery provider, to operate this website and process form
                submissions. These providers process data on our behalf and
                are not permitted to use it for their own purposes.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                International data processing
              </h2>
              <p className="mt-3">
                As UniformDirect operates across multiple countries,
                information you submit may be processed in a country other
                than your own. We take reasonable steps to protect
                information wherever it is processed.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Children&rsquo;s data
              </h2>
              <p className="mt-3">
                This marketing website is intended for use by school
                administrators, procurement teams and other adult decision-
                makers. It is not intended to, and does not knowingly,
                collect images or body measurements from children. Any
                future sizing product that involves children will require
                separate parental-consent, security, retention and privacy
                controls, which will be described in a dedicated policy at
                that time.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Contact and data-subject requests
              </h2>
              <p className="mt-3">
                To ask a question about this policy, request a copy of your
                data, or ask us to delete information we hold about you,
                contact us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="focus-ring rounded text-teal underline underline-offset-2">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}
