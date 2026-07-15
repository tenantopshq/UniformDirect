import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";
import { BENEFITS } from "@/lib/constants";
import { Check } from "lucide-react";
import OrderStatusMockup from "@/components/mockups/OrderStatusMockup";

export default function BenefitsSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container className="grid items-start gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="What a managed programme offers"
            title="Designed to make uniform programmes easier to run"
          />
          <ul className="mt-8 space-y-4">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <Check size={18} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                <span className="text-sm leading-relaxed text-ink sm:text-base">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center lg:justify-end">
          <OrderStatusMockup />
        </div>
      </Container>
    </section>
  );
}
