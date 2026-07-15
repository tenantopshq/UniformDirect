import Container from "@/components/layout/Container";
import { CAPABILITY_LABELS } from "@/lib/constants";

export default function TrustStrip() {
  return (
    <section className="border-y border-line bg-white py-8">
      <Container>
        <p className="mb-4 text-center text-sm text-slate sm:text-left">
          Built around quality manufacturing, reliable fulfilment and a
          better experience for schools and families.
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:justify-start">
          {CAPABILITY_LABELS.map((label) => (
            <li key={label} className="text-sm font-medium text-ink/70">
              {label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
