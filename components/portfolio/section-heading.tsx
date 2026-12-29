import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  action?: { href: string; label: string };
};

export function SectionHeading({
  index,
  label,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="eyebrow">
          <span className="eyebrow-index">{index}</span>
          <span aria-hidden="true">/</span>
          <span>{label}</span>
        </p>
        <h2 className="display mt-5 text-[2.1rem] sm:text-[2.65rem] md:text-[3.15rem]">
          {title}
        </h2>
      </div>
      <div className="flex flex-col gap-4 md:items-end md:text-right">
        {description && (
          <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
        {action && (
          <Link
            href={action.href}
            className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            {action.label}
            <span className="grid h-7 w-7 place-items-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}
