"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FAQ_SECTION } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/**
 * Keyboard-accessible single-open FAQ accordion with animated plus/minus icon rotation.
 */
export function Faq() {
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 bg-white py-18 md:py-24"
    >
      <div className="container-vet">
        <SectionHeading
          eyebrow={FAQ_SECTION.eyebrow}
          title={FAQ_SECTION.title}
          align="center"
          headingId="faq-heading"
        />

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start">
          {FAQ_SECTION.items.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className="rounded-[18px] border border-border-soft bg-white shadow-[var(--shadow-soft)]"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-bg-soft/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-400"
                  >
                    <span className="font-display text-base font-bold text-ink-900 md:text-lg">
                      {item.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                        isOpen
                          ? "border-teal-600 bg-teal-600 text-white"
                          : "border-border-soft bg-bg-soft text-teal-700"
                      )}
                    >
                      <span className="h-0.5 w-3.5 rounded-full bg-current" />
                      <span
                        className={cn(
                          "absolute h-3.5 w-0.5 rounded-full bg-current transition-all duration-200",
                          isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                        )}
                      />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: "auto", opacity: 1 }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-ink-600 md:text-base">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
