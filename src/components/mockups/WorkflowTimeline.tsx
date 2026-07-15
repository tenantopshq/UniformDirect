type Stage = { id: string; title: string; description: string };

export default function WorkflowTimeline({ stages }: { stages: Stage[] }) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {stages.map((stage, index) => (
        <li
          key={stage.id}
          className="relative rounded-2xl border border-line bg-white p-6 shadow-sm"
        >
          <span className="font-display text-sm text-sand">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-2 font-display text-lg font-medium text-ink">
            {stage.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate">
            {stage.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
