import { Badge } from "@hospitalos/ui";

interface SectionHeadingProps {
  readonly align?: "center" | "left";
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
}

export function SectionHeading({
  align = "left",
  description,
  eyebrow,
  title
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto items-center text-center" : "items-start";

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignment}`}>
      <Badge>{eyebrow}</Badge>
      <div className="space-y-4">
        <h2 className="text-balance text-3xl font-semibold tracking-[0] text-[var(--hos-color-text)] sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="text-pretty text-base leading-8 text-[var(--hos-color-text-muted)] sm:text-lg">
          {description}
        </p>
      </div>
    </div>
  );
}

