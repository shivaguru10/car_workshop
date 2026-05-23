import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  href: string;
  variant?: ButtonVariant;
  className?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-red text-white shadow-glow hover:bg-red-500 border border-brand-red",
  secondary:
    "border border-white/15 bg-white/8 text-white hover:border-white/30 hover:bg-white/12",
  ghost: "text-zinc-200 hover:bg-white/8 hover:text-white",
};

export function Button({ children, href, variant = "primary", className, ...props }: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-10 items-center justify-center rounded-xl px-4 py-2.5 text-[0.9rem] font-bold transition md:min-h-11 md:px-5",
    variants[variant],
    className,
  );

  if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} {...props}>
      {children}
    </Link>
  );
}
