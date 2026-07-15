import Container from "@/components/layout/Container";
import SizingMockup from "@/components/mockups/SizingMockup";
import { ShieldCheck } from "lucide-react";

export default function SizingSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div className="order-2 flex justify-center lg:order-1">
          <SizingMockup />
        </div>
        <div className="order-1 lg:order-2">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-teal">
            Intelligent sizing
          </p>
          <h2 className="text-balance font-display text-3xl font-medium text-ink sm:text-4xl">
            Better size recommendations. Fewer unnecessary exchanges.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate sm:text-lg">
            We are exploring a guided sizing experience that can help
            families select the most appropriate standard garment size based
            on height, age, fit preference and optional assisted
            measurements.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate">
            This is under active development. Our aim is a simple, guided
            experience — not a complex or invasive one.
          </p>
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-line bg-ivory p-4">
            <ShieldCheck size={20} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-slate">
              Privacy-conscious by design, with parental control and minimal
              data retention.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
