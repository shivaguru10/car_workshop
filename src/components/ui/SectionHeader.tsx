import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? <p className="eyebrow-line mb-3">{eyebrow}</p> : null}
      <h2 className="section-title">
        {title}
      </h2>
      {description ? (
        <p className="body-copy mt-3 max-w-2xl">{description}</p>
      ) : null}
    </div>
  );
}
