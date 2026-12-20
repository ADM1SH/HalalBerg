import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "ghost" | "ghostActive";
type ButtonSize = "sm" | "md";

// Kit buttons: Primary is an ink fill (one per view). Ghost is a quiet tool button with a 1 px hairline.
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "border-[1.5px] border-ink bg-ink text-on-primary",
  ghost: "border border-line bg-surface text-graphite hover:border-ink hover:text-ink",
  ghostActive: "border border-ink bg-ink text-on-primary",
};

// Every size keeps the 44 px kit touch target.
const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-11 px-3 text-label",
  md: "min-h-11 px-5 text-small",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`adm-press inline-flex items-center justify-center rounded font-sans font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
