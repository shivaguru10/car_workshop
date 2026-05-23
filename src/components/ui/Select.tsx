import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: string[];
}

export function Select({ label, error, options, id, className, ...props }: SelectProps) {
  const inputId = id ?? props.name;
  return (
    <label className="block text-sm font-medium text-zinc-200" htmlFor={inputId}>
      {label}
      <select
        id={inputId}
        className={cn(
          "mt-2 h-11 w-full rounded-2xl border border-white/10 bg-black/35 px-4 text-sm text-white transition focus:border-brand-red",
          error && "border-brand-red",
          className,
        )}
        {...props}
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <span className="mt-1 block text-xs text-red-300">{error}</span> : null}
    </label>
  );
}
