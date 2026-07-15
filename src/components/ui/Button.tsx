import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  showArrow?: boolean;
  className?: string;
};

type LinkButtonProps = BaseProps & {
  href: string;
  onClick?: () => void;
  type?: never;
  disabled?: never;
};

type ClickButtonProps = BaseProps & {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

type ButtonProps = LinkButtonProps | ClickButtonProps;

const VARIANT_CLASSES: Record<string, string> = {
  primary:
    "bg-ink text-ivory hover:bg-navy border border-ink",
  secondary:
    "bg-transparent text-ink border border-ink/20 hover:border-ink/60",
  ghost: "bg-transparent text-ink hover:text-teal",
};

export default function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    showArrow = false,
    className = "",
  } = props;

  const classes = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 focus-ring disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          size={16}
          className="transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} onClick={props.onClick} className={classes}>
        {content}
      </Link>
    );
  }

  const { onClick, type = "button", disabled } = props as ClickButtonProps;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}
