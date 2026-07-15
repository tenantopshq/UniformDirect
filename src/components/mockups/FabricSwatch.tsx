const SWATCHES = [
  { name: "Oxford Blue", hex: "#17365D" },
  { name: "Ivory Weave", hex: "#F7F5F0" },
  { name: "Sand Trim", hex: "#C9975B" },
  { name: "Deep Ink", hex: "#101C2E" },
];

export default function FabricSwatch({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-2xl border border-line bg-white p-4 shadow-sm ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">
        Fabric palette
      </p>
      <div className="mt-3 flex gap-2">
        {SWATCHES.map((swatch) => (
          <div key={swatch.name} className="flex-1">
            <div
              className="h-10 w-full rounded-lg border border-black/5"
              style={{ backgroundColor: swatch.hex }}
              aria-hidden="true"
            />
            <p className="mt-1.5 text-[10px] leading-tight text-slate">{swatch.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
