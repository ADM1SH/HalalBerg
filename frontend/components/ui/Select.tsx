import type { SelectHTMLAttributes } from "react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  options: SelectOption[];
}

// Kit select: same frame as the input. The focus ring comes from tokens.css.
export function Select({ options, className = "", ...rest }: SelectProps) {
  return (
    <select
      className={`h-11 rounded-input border-[1.5px] border-ink bg-surface px-3 text-small text-ink ${className}`}
      {...rest}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
