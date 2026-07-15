type LogoProps = {
  variant?: "dark" | "light";
  iconOnly?: boolean;
  className?: string;
};

export default function Logo({
  variant = "dark",
  iconOnly = false,
  className = "",
}: LogoProps) {
  const textColor = variant === "dark" ? "#101C2E" : "#F7F5F0";
  const strokeColor = variant === "dark" ? "#101C2E" : "#F7F5F0";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M18 16v20a14 14 0 0 0 28 0V16"
          stroke={strokeColor}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M18 16h28"
          stroke="#C9975B"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
      {!iconOnly && (
        <span
          className="font-display text-[1.15rem] font-medium tracking-tight"
          style={{ color: textColor }}
        >
          UniformDirect
        </span>
      )}
    </span>
  );
}
