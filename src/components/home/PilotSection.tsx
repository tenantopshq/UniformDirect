import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import InventoryMockup from "@/components/mockups/InventoryMockup";
import { PILOT_BENEFITS } from "@/lib/constants";
import { Check } from "lucide-react";

export default function PilotSection() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-teal">
            Pilot programme
          </p>
          <h2 className="text-balance font-display text-3xl font-medium text-ink sm:text-4xl">
            Help shape a better uniform programme
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate sm:text-lg">
            We are inviting a small number of school leaders and operations
            teams to share how their current uniform programme works, where
            problems occur and what a better service should look like.
          </p>
          <ul className="mt-6 space-y-3">
            {PILOT_BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <Check size={16} className="mt-1 shrink-0 text-teal" aria-hidden="true" />
                <span className="text-sm leading-relaxed text-ink">{benefit}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/pilot-programme" variant="primary" showArrow>
              Become a Pilot Partner
            </Button>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <InventoryMockup />
        </div>
      </Container>
    </section>
  );
}
