import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn("premium-panel p-4 transition duration-300 hover:-translate-y-1 hover:border-white/20 md:p-5", className)}>
      {children}
    </div>
  );
}
