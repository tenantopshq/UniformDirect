import Container from "@/components/layout/Container";
import FabricSwatch from "@/components/mockups/FabricSwatch";

export default function ManufacturingSection() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-teal">
            Manufacturing
          </p>
          <h2 className="text-balance font-display text-3xl font-medium text-ink sm:text-4xl">
            Manufacturing expertise, connected to modern institutions
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate sm:text-lg">
            UniformDirect is being built to connect experienced garment
            manufacturing in Bangladesh with the service standards expected
            by international schools in the Middle East. The goal is not
            simply to supply garments, but to manage quality, sizing,
            ordering and fulfilment as one coordinated programme.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate">
            Bangladesh is one of the world&rsquo;s leading garment-manufacturing
            centres. We intend to draw on that capability while building the
            technology and service layer schools expect from a modern
            supplier.
          </p>
        </div>
        <div className="flex justify-center">
          <FabricSwatch className="w-full max-w-sm" />
        </div>
      </Container>
    </section>
  );
}
