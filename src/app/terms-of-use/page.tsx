import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/layout/Container";
import { CONTACT_EMAIL } from "@/lib/constants";
import { AlertTriangle } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: "The terms governing use of the UniformDirect marketing website.",
  path: "/terms-of-use",
});

export default function TermsOfUsePage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        description="Last updated: this is a placeholder set of terms for UniformDirect's pre-launch marketing website."
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]}
      />

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <div className="mb-10 flex items-start gap-3 rounded-2xl border border-sand/40 bg-sand/10 p-5">
            <AlertTriangle size={20} className="mt-0.5 shrink-0 text-sand" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-ink">
              This is a placeholder set of terms for a pre-launch marketing
              website. It should be reviewed and finalised by qualified
              legal counsel before commercial launch.
            </p>
          </div>

          <div className="space-y-8 text-sm leading-relaxed text-slate sm:text-base">
            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Website use
              </h2>
              <p className="mt-3">
                By using this website, you agree to use it only for lawful
                purposes and in a way that does not infringe the rights of,
                or restrict, anyone else&rsquo;s use of it.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Informational nature of the service
              </h2>
              <p className="mt-3">
                UniformDirect is currently in market validation and pilot
                development. Content on this website describes a proposed
                service and is provided for informational purposes. It does
                not constitute an offer of goods or services, and no
                contractual relationship is formed by browsing this website.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                No guarantee of future service availability
              </h2>
              <p className="mt-3">
                Features, timelines and availability described on this
                website may change as UniformDirect&rsquo;s service and
                operating model are developed and refined. We make no
                guarantee that any particular feature will be available at
                launch or at all.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Intellectual property
              </h2>
              <p className="mt-3">
                The content, design and branding of this website are owned by
                UniformDirect or its licensors and may not be copied,
                reproduced or reused without prior written permission.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Enquiry submissions
              </h2>
              <p className="mt-3">
                Submitting an enquiry or pilot programme interest form does
                not guarantee acceptance into any pilot programme or future
                commercial arrangement.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Third-party links
              </h2>
              <p className="mt-3">
                This website may link to third-party websites, such as a
                booking or scheduling tool. We are not responsible for the
                content or practices of third-party websites.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Liability limitations
              </h2>
              <p className="mt-3">
                To the fullest extent permitted by law, UniformDirect
                excludes liability for any loss or damage arising from your
                use of this website, other than liability that cannot be
                excluded by law.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">
                Jurisdiction
              </h2>
              <p className="mt-3">
                [Placeholder: these terms will be governed by the laws of a
                jurisdiction to be confirmed by UniformDirect and its legal
                counsel prior to launch.]
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium text-ink">Contact</h2>
              <p className="mt-3">
                Questions about these terms can be sent to{" "}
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
