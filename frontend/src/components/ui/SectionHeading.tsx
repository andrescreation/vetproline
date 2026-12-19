import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  headingId?: string;
  className?: string;
}

/**
 * Consistent section eyebrow, Manrope display heading, and optional right-aligned action link.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  align = "left",
  theme = "light",
  headingId,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  const hasAction = Boolean(actionLabel && actionHref);

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        !isCentered && hasAction
          ? "md:flex-row md:items-end md:justify-between"
          : "",
        isCentered && hasAction
          ? "md:grid md:grid-cols-3 md:items-end"
          : "",
        isCentered ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {isCentered && hasAction ? <div className="hidden md:block" aria-hidden="true" /> : null}
      <div className={cn("max-w-2xl", isCentered && "mx-auto")}>
        <p
          className={cn(
            "mb-3 font-sans text-xs font-bold uppercase tracking-[0.14em]",
            isDark ? "text-cyan-400" : "text-teal-600"
          )}
        >
          {eyebrow}
        </p>
        <h2
          id={headingId}
          className={cn(
            "font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold tracking-[-0.025em] leading-[1.12]",
            isDark ? "text-white" : "text-ink-900"
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "mt-4 text-base md:text-lg leading-relaxed",
              isDark ? "text-white/80" : "text-ink-600"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className={cn(
            "group inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap transition-colors",
            isCentered && "md:justify-self-end",
            isDark
              ? "text-cyan-400 hover:text-white"
              : "text-teal-600 hover:text-teal-700"
          )}
        >
          <span>{actionLabel}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      ) : null}
    </div>
  );
}
