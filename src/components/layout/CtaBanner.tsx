import Container from "./Container";
import Button from "@/components/ui/Button";
import { CONTACT_EMAIL } from "@/lib/constants";

type CtaBannerProps = {
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export default function CtaBanner({
  title,
  description,
  primaryLabel = "Discuss a Pilot",
  primaryHref = "/pilot-programme",
  secondaryLabel = "Contact UniformDirect",
  secondaryHref = "/contact",
}: CtaBannerProps) {
  return (
    <section className="bg-ink py-16 sm:py-20">
      <Container className="flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <h2 className="text-balance font-display text-3xl font-medium text-ivory sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ivory/70">
            {description}
          </p>
          <p className="mt-4 text-sm text-ivory/50">{CONTACT_EMAIL}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={primaryHref} variant="primary" showArrow className="!bg-teal !border-teal hover:!bg-teal/90">
            {primaryLabel}
          </Button>
          <Button
            href={secondaryHref}
            variant="secondary"
            className="!border-ivory/30 !text-ivory hover:!border-ivory"
          >
            {secondaryLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}
