"use client";

import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { HERO_CONTENT } from "@/data/content";
import { cn } from "@/lib/utils";

interface BellAnnouncementProps {
  text?: string;
  className?: string;
}

/**
 * Signature hero announcement: bare amber bell icon that jingles on load with
 * fading curved motion arcs, followed by the early-access text emerging from
 * the right of the bell, and a subtle repeat jingle every 9 seconds.
 */
export function BellAnnouncement({
  text = HERO_CONTENT.announcement,
  className,
}: BellAnnouncementProps) {
  const prefersReducedMotion = useReducedMotion();
  const [ringCycle, setRingCycle] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      setRingCycle((prev) => prev + 1);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div className={cn("inline-flex items-center gap-3", className)}>
        <span className="inline-flex shrink-0 items-center justify-center text-amber-400">
          <Bell className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
        </span>
        <span className="text-sm font-semibold tracking-wide text-amber-400 sm:text-base">
          {text}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      {/* Screen readers receive the full announcement text immediately */}
      <span className="sr-only">{text}</span>

      <span className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center">
        {/* Left curved motion arcs */}
        <motion.svg
          key={`arcs-left-${ringCycle}`}
          viewBox="0 0 12 24"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -left-2 top-0.5 h-6 w-3 text-amber-400"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: [0, 0.95, 0.85, 0], scale: [0.85, 1.05, 1, 0.95] }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <path
            d="M9 5C6.2 7.5 6.2 14.5 9 17"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M5.5 7.5C3.6 9.3 3.6 12.7 5.5 14.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Bell icon rotating from top center */}
        <motion.span
          key={`bell-${ringCycle}`}
          aria-hidden="true"
          style={{ transformOrigin: "top center" }}
          className="inline-flex text-amber-400"
          initial={{ rotate: 0 }}
          animate={{
            rotate:
              ringCycle === 0
                ? [0, -18, 14, -10, 6, 0]
                : [0, -13, 10, -7, 4, 0],
          }}
          transition={{
            duration: ringCycle === 0 ? 0.7 : 0.65,
            ease: "easeInOut",
          }}
        >
          <Bell className="h-6 w-6" strokeWidth={2.2} />
        </motion.span>

        {/* Right curved motion arcs */}
        <motion.svg
          key={`arcs-right-${ringCycle}`}
          viewBox="0 0 12 24"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 top-0.5 h-6 w-3 text-amber-400"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: [0, 0.95, 0.85, 0], scale: [0.85, 1.05, 1, 0.95] }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <path
            d="M3 5C5.8 7.5 5.8 14.5 3 17"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M6.5 7.5C8.4 9.3 8.4 12.7 6.5 14.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </motion.svg>
      </span>

      {/* Visual text fans out from the right of the bell on every ring cycle */}
      <motion.span
        key={`text-${ringCycle}`}
        aria-hidden="true"
        initial={{ opacity: 0, x: -16, clipPath: "inset(0 100% 0 0)" }}
        animate={{ opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)" }}
        transition={{
          delay: 0.25,
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="text-sm font-semibold tracking-wide text-amber-400 sm:text-base"
      >
        {text}
      </motion.span>
    </div>
  );
}
