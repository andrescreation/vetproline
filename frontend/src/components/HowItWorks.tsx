"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HOW_IT_WORKS_SECTION } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const LOOP_DURATION = 20;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * 26; // r=26 inside 56x56 viewBox

const STEP_RING_KEYFRAMES: Record<
  number,
  { dashoffset: number[]; opacity: number[]; times: number[] }
> = {
  1: {
    dashoffset: [CIRCLE_CIRCUMFERENCE, 0, 0, 0, CIRCLE_CIRCUMFERENCE, CIRCLE_CIRCUMFERENCE],
    opacity: [0.4, 1, 1, 0, 0, 0],
    times: [0, 0.14, 0.2, 0.24, 0.25, 1],
  },
  2: {
    dashoffset: [
      CIRCLE_CIRCUMFERENCE,
      CIRCLE_CIRCUMFERENCE,
      0,
      0,
      0,
      CIRCLE_CIRCUMFERENCE,
      CIRCLE_CIRCUMFERENCE,
    ],
    opacity: [0, 0, 1, 1, 0, 0, 0],
    times: [0, 0.34, 0.48, 0.54, 0.58, 0.59, 1],
  },
  3: {
    dashoffset: [
      CIRCLE_CIRCUMFERENCE,
      CIRCLE_CIRCUMFERENCE,
      0,
      0,
      0,
      CIRCLE_CIRCUMFERENCE,
      CIRCLE_CIRCUMFERENCE,
    ],
    opacity: [0, 0, 1, 1, 0, 0, 0],
    times: [0, 0.68, 0.82, 0.88, 0.94, 0.95, 1],
  },
};

/**
 * Three-step onboarding flow with a continuous animated yellow ring that
 * circles Step 1, travels along the connector line to Step 2, circles Step 2,
 * travels to Step 3, circles Step 3, and loops seamlessly.
 */
export function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-24 bg-white py-18 md:py-24"
    >
      <div className="container-vet">
        <SectionHeading
          eyebrow={HOW_IT_WORKS_SECTION.eyebrow}
          title={HOW_IT_WORKS_SECTION.title}
          align="center"
          headingId="how-it-works-heading"
        />

        <div className="relative mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
          {/* Desktop horizontal connecting line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-[16.67%] left-[16.67%] hidden h-0.5 overflow-hidden bg-border-soft lg:block"
          >
            {!prefersReducedMotion ? (
              <>
                {/* Pulse travelling from Step 1 to Step 2 */}
                <motion.div
                  className="absolute inset-y-0 left-0 w-1/2 origin-left bg-amber-400"
                  animate={{
                    scaleX: [0, 0, 1, 1, 0, 0],
                    opacity: [0, 0, 1, 0, 0, 0],
                  }}
                  transition={{
                    duration: LOOP_DURATION,
                    repeat: Infinity,
                    ease: "linear",
                    times: [0, 0.16, 0.34, 0.38, 0.39, 1],
                  }}
                />
                {/* Pulse travelling from Step 2 to Step 3 */}
                <motion.div
                  className="absolute inset-y-0 left-1/2 w-1/2 origin-left bg-amber-400"
                  animate={{
                    scaleX: [0, 0, 1, 1, 0, 0],
                    opacity: [0, 0, 1, 0, 0, 0],
                  }}
                  transition={{
                    duration: LOOP_DURATION,
                    repeat: Infinity,
                    ease: "linear",
                    times: [0, 0.50, 0.68, 0.72, 0.73, 1],
                  }}
                />
              </>
            ) : null}
          </div>

          {/* Mobile vertical connecting line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 bottom-7 left-7 w-0.5 overflow-hidden bg-border-soft lg:hidden"
          >
            {!prefersReducedMotion ? (
              <>
                <motion.div
                  className="absolute inset-x-0 top-0 h-1/2 origin-top bg-amber-400"
                  animate={{
                    scaleY: [0, 0, 1, 1, 0, 0],
                    opacity: [0, 0, 1, 0, 0, 0],
                  }}
                  transition={{
                    duration: LOOP_DURATION,
                    repeat: Infinity,
                    ease: "linear",
                    times: [0, 0.16, 0.34, 0.38, 0.39, 1],
                  }}
                />
                <motion.div
                  className="absolute inset-x-0 top-1/2 h-1/2 origin-top bg-amber-400"
                  animate={{
                    scaleY: [0, 0, 1, 1, 0, 0],
                    opacity: [0, 0, 1, 0, 0, 0],
                  }}
                  transition={{
                    duration: LOOP_DURATION,
                    repeat: Infinity,
                    ease: "linear",
                    times: [0, 0.50, 0.68, 0.72, 0.73, 1],
                  }}
                />
              </>
            ) : null}
          </div>

          {HOW_IT_WORKS_SECTION.steps.map((item, index) => {
            const ringAnim = STEP_RING_KEYFRAMES[item.step];

            return (
              <Reveal key={item.step} delay={index * 0.1}>
                <div className="relative flex items-start gap-5 lg:flex-col lg:items-center lg:text-center">
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-teal-600 font-display text-lg font-extrabold text-white shadow-[var(--shadow-soft)] ring-4 ring-white">
                    {!prefersReducedMotion && ringAnim ? (
                      <svg
                        viewBox="0 0 56 56"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-14 w-14 -rotate-90"
                      >
                        <motion.circle
                          cx="28"
                          cy="28"
                          r="26"
                          fill="none"
                          stroke="#FFB81C"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray={CIRCLE_CIRCUMFERENCE}
                          animate={{
                            strokeDashoffset: ringAnim.dashoffset,
                            opacity: ringAnim.opacity,
                          }}
                          transition={{
                            duration: LOOP_DURATION,
                            repeat: Infinity,
                            ease: "easeInOut",
                            times: ringAnim.times,
                          }}
                        />
                      </svg>
                    ) : null}
                    <span>{item.step}</span>
                  </div>

                  <div className="pt-1 lg:pt-2">
                    <h3 className="font-display text-xl font-bold text-ink-900">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-ink-600 md:text-base lg:mx-auto">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
