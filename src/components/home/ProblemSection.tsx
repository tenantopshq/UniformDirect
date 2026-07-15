import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";
import { PROBLEMS } from "@/lib/constants";
import { AlertCircle } from "lucide-react";

export default function ProblemSection() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="The problem"
          title="Uniform programmes should not create operational headaches"
          description="Most schools manage uniforms through a patchwork of local suppliers, spreadsheets and manual processes. Small issues compound into real disruption."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((problem) => (
            <div
              key={problem}
              className="rounded-2xl border border-line bg-white p-5 transition-shadow hover:shadow-md"
            >
              <AlertCircle size={18} className="text-sand" aria-hidden="true" />
              <p className="mt-3 text-sm leading-relaxed text-ink">{problem}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
