import type { ReactNode } from "react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}

/**
 * Shared dark navy page header banner for secondary routes, providing a single semantic h1.
 */
export function PageBanner({
  eyebrow,
  title,
  description,
  actions,
}: PageBannerProps) {
  return (
    <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 py-16 text-white md:py-22">
      <div className="container-vet">
        <div className="max-w-3xl">
          <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-cyan-400">
            {eyebrow}
          </p>
          <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            {description}
          </p>
          {actions ? (
            <div className="mt-7 flex flex-wrap items-center gap-4">{actions}</div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
