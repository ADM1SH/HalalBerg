import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

// Kit input: surface fill, 1.5 px ink frame, 44 px high. The focus ring comes from tokens.css.
export function Input({ className = "", ...rest }: InputProps) {
  return (
    <input
      className={`h-11 rounded-input border-[1.5px] border-ink bg-surface px-3 text-small text-ink placeholder:text-graphite ${className}`}
      {...rest}
    />
  );
}
