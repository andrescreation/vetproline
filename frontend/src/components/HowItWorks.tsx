import { HOW_IT_WORKS_SECTION } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/**
 * Three-step onboarding flow with a responsive horizontal/vertical connecting line.
 */
export function HowItWorks() {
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
            className="pointer-events-none absolute top-7 right-[16.67%] left-[16.67%] hidden h-px bg-border-soft lg:block"
          />

          {/* Mobile vertical connecting line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 bottom-7 left-7 w-px bg-border-soft lg:hidden"
          />

          {HOW_IT_WORKS_SECTION.steps.map((item, index) => {
            const isActiveStep = item.step === 1;

            return (
              <Reveal key={item.step} delay={index * 0.1}>
                <div className="relative flex items-start gap-5 lg:flex-col lg:items-center lg:text-center">
                  <div
                    className={cn(
                      "relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-teal-600 font-display text-lg font-extrabold text-white shadow-[var(--shadow-soft)]",
                      isActiveStep
                        ? "border-2 border-amber-400 ring-4 ring-amber-400/20"
                        : "ring-4 ring-white"
                    )}
                  >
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
