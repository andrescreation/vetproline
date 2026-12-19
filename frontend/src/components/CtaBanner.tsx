import { ArrowRight } from "lucide-react";
import { CTA_BANNER } from "@/data/content";
import { Button } from "@/components/ui/Button";

function ShieldPawIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.5 4.5 5.8v5.7c0 4.9 3.2 9.2 7.5 10.5 4.3-1.3 7.5-5.6 7.5-10.5V5.8L12 2.5Z" />
      <circle cx="9.2" cy="10.2" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="12" cy="8.9" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="14.8" cy="10.2" r="0.85" fill="currentColor" stroke="none" />
      <path
        d="M12 11.7c-1.3 0-2.3 1-2.3 2.1 0 .8.6 1.3 1.3 1.3.4 0 .7-.1 1-.1s.6.1 1 .1c.7 0 1.3-.5 1.3-1.3 0-1.1-1-2.1-2.3-2.1Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/**
 * Dark navy rounded early-access call-to-action banner.
 */
export function CtaBanner() {
  return (
    <section
      aria-labelledby="cta-banner-heading"
      className="bg-white pb-18 pt-4 md:pb-24"
    >
      <div className="container-vet">
        <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900 px-6 py-10 shadow-[var(--shadow-navy-bar)] md:px-12 md:py-14">
          {/* Subtle low-opacity background shield-paw detail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-10 text-cyan-400 opacity-[0.06] md:-top-10 md:bottom-auto md:right-16"
          >
            <ShieldPawIcon className="h-56 w-56 md:h-64 md:w-64" />
          </div>

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-teal-500/40 bg-teal-600/20 text-cyan-400">
                <ShieldPawIcon className="h-7 w-7" />
              </div>

              <div>
                <h2
                  id="cta-banner-heading"
                  className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl"
                >
                  {CTA_BANNER.heading}
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
                  {CTA_BANNER.description}
                </p>
              </div>
            </div>

            <Button
              href={CTA_BANNER.ctaHref}
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              className="shrink-0"
            >
              {CTA_BANNER.ctaLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
