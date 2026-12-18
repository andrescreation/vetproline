"use client";

import { useEffect, useRef, useState } from "react";
import { Ban, Clock, Monitor, Shield } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { STATS_ITEMS, type StatItem } from "@/data/content";
import { cn } from "@/lib/utils";

const STAT_ICONS: Record<StatItem["icon"], typeof Shield> = {
  shield: Shield,
  clock: Clock,
  ban: Ban,
  monitor: Monitor,
};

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
    <section aria-label="Platform highlights" className="relative z-20 -mt-12 sm:-mt-14 lg:-mt-16">
      <div className="container-vet">
        <motion.div
          ref={containerRef}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[20px] border border-white/10 bg-navy-900 px-4 py-6 shadow-[var(--shadow-navy-bar)] sm:px-8 sm:py-7"
        >
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/12">
            {STATS_ITEMS.map((item) => {
              const Icon = STAT_ICONS[item.icon];
              return (
                <div
                  key={item.id}
                  className={cn(
                    "flex items-center gap-3.5 px-1 sm:px-3 lg:justify-center lg:px-6"
                  )}
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/6 text-cyan-400">
                    <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-2xl font-extrabold leading-none tracking-tight text-white sm:text-[1.75rem]">
                      <StatValue item={item} active={isInView} />
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-white/75 sm:text-sm">
                      {item.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
