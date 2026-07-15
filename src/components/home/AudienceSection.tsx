import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";
import { AUDIENCES } from "@/lib/constants";

export default function AudienceSection() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Who it is for"
          title="Built for institutions, starting with schools"
          description="Independent international schools are our initial focus. The same approach is expected to extend to other uniformed institutions over time."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((audience) => (
            <div
              key={audience.title}
              className="rounded-2xl border border-line bg-white p-6"
            >
              <h3 className="font-display text-lg font-medium text-ink">
                {audience.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                {audience.description}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-slate">
          Beyond schools, we expect the same design, sizing and fulfilment
          approach to apply to healthcare, hospitality, corporate and other
          service organisations in future.
        </p>
      </Container>
    </section>
  );
}
