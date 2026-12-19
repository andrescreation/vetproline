"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { TESTIMONIALS_SECTION, type TestimonialItem } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const STAR_INDICES = [0, 1, 2, 3, 4] as const;

function TestimonialCard({
  item,
  isDuplicate = false,
}: {
  item: TestimonialItem;
  isDuplicate?: boolean;
}) {
  return (
    <article
      tabIndex={isDuplicate ? undefined : 0}
      className={cn(
        "flex w-[min(85vw,360px)] shrink-0 flex-col justify-between rounded-[18px] border border-border-soft bg-white p-6 shadow-[var(--shadow-card)] transition-shadow duration-200 hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400",
        isDuplicate && "w-[min(85vw,360px)]"
      )}
    >
      <div>
        <div
          className="flex items-center gap-1"
          aria-label="5 out of 5 stars"
        >
          {STAR_INDICES.map((starIndex) => (
            <Star
              key={starIndex}
              className="h-4 w-4 fill-amber-500 text-amber-500"
              aria-hidden="true"
            />
          ))}
        </div>

        <blockquote className="mt-4 text-sm leading-relaxed text-ink-900 md:text-base">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <div className="mt-6 flex items-center gap-3.5">
        {item.avatarUrl ? (
          <Image
            src={item.avatarUrl}
            alt={item.name}
            width={42}
            height={42}
            className="h-[42px] w-[42px] shrink-0 rounded-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className={cn(
              "flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full font-display text-sm font-bold",
              item.avatarTone === "teal"
                ? "bg-teal-600 text-white"
                : "bg-amber-500 text-navy-950"
            )}
          >
            {item.initials}
          </div>
        )}

        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold text-ink-900">
            {item.name}
          </p>
          <p className="truncate text-xs font-medium text-teal-600">
            {item.role}
          </p>
        </div>
      </div>
    </article>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: readonly TestimonialItem[];
  direction: "left" | "right";
}) {
  const trackClass =
    direction === "left" ? "marquee-track-left" : "marquee-track-right";
  const repeatedItems = [
    ...items.map((item, idx) => ({ item, copy: `a-${idx}` })),
    ...items.map((item, idx) => ({ item, copy: `b-${idx}` })),
    ...items.map((item, idx) => ({ item, copy: `c-${idx}` })),
  ];

  return (
    <div className="overflow-hidden py-1">
      <div className={cn("flex w-max", trackClass)}>
        <div className="flex shrink-0 gap-5 pr-5">
          {repeatedItems.map(({ item, copy }) => (
            <TestimonialCard
              key={`${item.id}-${copy}`}
              item={item}
              isDuplicate={copy !== "a-0" && !copy.startsWith("a-")}
            />
          ))}
        </div>
        <div className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
          {repeatedItems.map(({ item, copy }) => (
            <TestimonialCard
              key={`${item.id}-dup-${copy}`}
              item={item}
              isDuplicate
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Two-row straight horizontal testimonials marquee with hover/focus pause and reduced-motion static grid fallback.
 */
export function TestimonialsMarquee() {
  const prefersReducedMotion = useReducedMotion();
  const allItems = [
    ...TESTIMONIALS_SECTION.topRow,
    ...TESTIMONIALS_SECTION.bottomRow,
  ];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-24 bg-bg-soft py-18 md:py-24"
    >
      <div className="container-vet">
        <SectionHeading
          eyebrow={TESTIMONIALS_SECTION.eyebrow}
          title={TESTIMONIALS_SECTION.title}
          align="center"
          headingId="testimonials-heading"
        />
      </div>

      {prefersReducedMotion ? (
        <div className="container-vet mt-12">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {allItems.map((item) => (
              <div key={item.id} className="flex [&>article]:w-full">
                <TestimonialCard item={item} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="marquee-group relative mt-12 flex flex-col gap-5 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-bg-soft to-transparent md:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-bg-soft to-transparent md:w-28"
          />

          <MarqueeRow items={TESTIMONIALS_SECTION.topRow} direction="left" />
          <MarqueeRow items={TESTIMONIALS_SECTION.bottomRow} direction="right" />
        </div>
      )}
    </section>
  );
}
