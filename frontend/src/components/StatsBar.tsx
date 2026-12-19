"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { STATS_ITEMS, type StatItem } from "@/data/content";
import { cn } from "@/lib/utils";

function StatValue({ item, active }: { item: StatItem; active: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const target = typeof item.value === "number" ? item.value : 0;
  const shouldAnimate =
    item.animateCount && typeof item.value === "number" && !prefersReducedMotion;
  const [displayNumber, setDisplayNumber] = useState(0);

  useEffect(() => {
    if (!shouldAnimate || !active) return;

    let frameId = 0;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNumber(Math.round(target * eased));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [active, shouldAnimate, target]);

  if (!shouldAnimate) {
    return (
      <span>
        {item.value}
        {item.suffix ?? ""}
      </span>
    );
  }

  return (
    <span>
      {active ? displayNumber : 0}
      {item.suffix ?? ""}
    </span>
  );
}

/**
 * Dark navy rounded stats bar overlapping the bottom edge of the hero.
 * Displays a 2x2 grid on mobile and a 4-column divided bar on desktop.
 */
export function StatsBar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section aria-label="Platform highlights" className="relative z-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-1/2 bg-bg-soft"
      />
      <div className="container-vet relative -mt-14 sm:-mt-16 lg:-mt-20">
        <motion.div
          ref={containerRef}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[20px] border border-white/10 bg-navy-900 px-2 py-4 shadow-[var(--shadow-navy-bar)] sm:px-8 sm:py-6"
        >
          <div className="grid grid-cols-4 divide-x divide-white/12">
            {STATS_ITEMS.map((item) => (
              <div
                key={item.id}
                className={cn(
                  "flex flex-col items-center justify-center px-1.5 text-center sm:px-4 lg:px-6"
                )}
              >
                <p className="font-display text-lg font-extrabold leading-none tracking-tight text-white sm:text-[1.85rem]">
                  <StatValue item={item} active={isInView} />
                </p>
                <p className="mt-1 text-[10px] leading-tight font-medium text-white/75 sm:mt-1.5 sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
