const NODES = [
  { label: "Design", detail: "Spec agreed" },
  { label: "Manufacture", detail: "In production" },
  { label: "Quality", detail: "Checked" },
  { label: "Sizing", detail: "Recommended" },
  { label: "Ordering", detail: "Parent order" },
  { label: "Delivery", detail: "Dispatched" },
];

export default function HeroVisual() {
  return (
    <div
      className="weave-bg relative w-full rounded-3xl border border-line bg-white p-6 shadow-xl sm:p-8"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">
          Programme overview
        </span>
        <span className="rounded-full bg-teal/10 px-2.5 py-1 text-[10px] font-medium text-teal">
          Proposed workflow
        </span>
      </div>

      <div className="relative mt-8">
        <div
          className="absolute left-0 right-0 top-[18px] border-t-2 border-dashed border-line"
          style={{ zIndex: 0 }}
        />
        <div className="relative z-10 grid grid-cols-3 gap-x-3 gap-y-8 sm:grid-cols-6">
          {NODES.map((node, index) => (
            <div key={node.label} className="flex flex-col items-center text-center">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-semibold ${
                  index < 3
                    ? "border-teal bg-teal text-white"
                    : "border-line bg-white text-slate"
                }`}
              >
                {index + 1}
              </div>
              <p className="mt-2 text-[11px] font-medium text-ink">{node.label}</p>
              <p className="text-[10px] text-slate">{node.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-ivory p-4">
          <p className="text-[11px] text-slate">Recommended size</p>
          <p className="mt-1 font-display text-xl font-medium text-ink">Age 7–8</p>
          <p className="mt-0.5 text-[10px] text-teal">High confidence</p>
        </div>
        <div className="rounded-xl bg-ivory p-4">
          <p className="text-[11px] text-slate">Core sizes</p>
          <p className="mt-1 font-display text-xl font-medium text-ink">In stock</p>
          <p className="mt-0.5 text-[10px] text-slate">Replenishment monitored</p>
        </div>
      </div>
    </div>
  );
}
