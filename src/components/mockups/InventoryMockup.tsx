const ROWS = [
  { item: "Junior polo — navy", stock: 82, status: "In stock" },
  { item: "Summer dress — sand check", stock: 14, status: "Low" },
  { item: "PE t-shirt — teal", stock: 63, status: "In stock" },
];

export default function InventoryMockup({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full max-w-sm rounded-2xl border border-line bg-white p-5 shadow-md ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">
        Stock visibility
      </p>
      <div className="mt-3 space-y-2.5">
        {ROWS.map((row) => (
          <div
            key={row.item}
            className="flex items-center justify-between rounded-lg border border-line/70 px-3 py-2"
          >
            <div>
              <p className="text-[12.5px] font-medium text-ink">{row.item}</p>
              <p className="text-[11px] text-slate">{row.stock} units</p>
            </div>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                row.status === "Low"
                  ? "bg-sand/20 text-sand"
                  : "bg-teal/10 text-teal"
              }`}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
