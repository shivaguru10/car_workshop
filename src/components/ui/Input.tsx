import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function Input({ label, error, id, className, ...props }: InputProps) {
  const inputId = id ?? props.name;
  return (
    <label className="block text-sm font-medium text-zinc-200" htmlFor={inputId}>
      {label}
      <input
        id={inputId}
        className={cn(
          "mt-2 h-11 w-full rounded-2xl border border-white/10 bg-black/35 px-4 text-sm text-white placeholder:text-zinc-500 transition focus:border-brand-red",
          error && "border-brand-red",
          className,
        )}
        {...props}
      />
      {error ? <span className="mt-1 block text-xs text-red-300">{error}</span> : null}
    </label>
  );
}
