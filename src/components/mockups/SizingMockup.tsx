export default function SizingMockup({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full max-w-xs rounded-2xl border border-line bg-white p-5 shadow-md ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">
        Guided sizing
      </p>

      <div className="mt-4 space-y-3">
        <div>
          <label className="text-[11px] text-slate">Height (cm)</label>
          <div className="mt-1 flex items-center justify-between rounded-lg border border-line px-3 py-2 text-sm text-ink">
            <span>128</span>
            <span className="text-slate/50">cm</span>
          </div>
        </div>
        <div>
          <label className="text-[11px] text-slate">Fit preference</label>
          <div className="mt-1 flex gap-2">
            {["Slim", "Regular", "Relaxed"].map((fit, i) => (
              <span
                key={fit}
                className={`rounded-full border px-2.5 py-1 text-[11px] ${
                  i === 1
                    ? "border-teal bg-teal/10 text-teal"
                    : "border-line text-slate"
                }`}
              >
                {fit}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked
            readOnly
            className="h-4 w-4 rounded border-line accent-teal"
            aria-hidden="true"
          />
          <span className="text-[11px] text-slate">Include growth allowance</span>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-ivory p-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-slate">Recommended size</span>
          <span className="rounded-full bg-teal/10 px-2 py-0.5 text-[10px] font-medium text-teal">
            High confidence
          </span>
        </div>
        <p className="mt-1 font-display text-2xl font-medium text-ink">Age 7–8</p>
      </div>
    </div>
  );
}
