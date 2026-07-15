const STEPS = ["Ordered", "In production", "Quality check", "Dispatched"];

export default function OrderStatusMockup({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full max-w-sm rounded-2xl border border-line bg-white p-5 shadow-md ${className}`}>
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">
          Order status
        </p>
        <span className="text-[11px] text-slate">#UD-10422</span>
      </div>

      <div className="mt-4 flex items-center">
        {STEPS.map((step, index) => (
          <div key={step} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`h-2.5 w-2.5 rounded-full ${
                  index <= 2 ? "bg-teal" : "bg-line"
                }`}
                aria-hidden="true"
              />
              <span className="w-16 text-center text-[10px] leading-tight text-slate">
                {step}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div
                className={`mx-1 h-px flex-1 ${index < 2 ? "bg-teal" : "bg-line"}`}
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
