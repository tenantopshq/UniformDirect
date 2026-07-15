import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";
import WorkflowTimeline from "@/components/mockups/WorkflowTimeline";
import { WORKFLOW_STAGES } from "@/lib/constants";

export default function SolutionSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="The proposed solution"
          title="One partner across the entire uniform journey"
          description="UniformDirect is being designed to bring design, manufacturing, sizing, ordering and fulfilment together as a single, coordinated programme."
        />
        <div className="mt-12">
          <WorkflowTimeline stages={WORKFLOW_STAGES} />
        </div>
      </Container>
    </section>
  );
}
