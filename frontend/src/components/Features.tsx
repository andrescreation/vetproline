import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  FileText,
  Package,
  Receipt,
  Users,
} from "lucide-react";
import { FEATURES_SECTION, type FeatureCardItem } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FEATURE_ICONS: Record<
  FeatureCardItem["icon"],
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  records: FileText,
  calendar: Calendar,
  receipt: Receipt,
  package: Package,
  users: Users,
  reports: BarChart3,
};

/**
 * Six-card feature grid highlighting VetProLine's core clinic modules.
 */
export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-24 bg-bg-soft py-18 md:py-24"
    >
      <div className="container-vet">
        <SectionHeading
          eyebrow={FEATURES_SECTION.eyebrow}
          title={FEATURES_SECTION.title}
          actionLabel={FEATURES_SECTION.actionLabel}
          actionHref={FEATURES_SECTION.actionHref}
          headingId="features-heading"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES_SECTION.items.map((item, index) => {
            const Icon = FEATURE_ICONS[item.icon];

            return (
              <Reveal key={item.slug} delay={index * 0.08} className="h-full">
                <Link
                  href={`/features#${item.slug}`}
                  className="group flex h-full flex-col rounded-[18px] border border-border-soft bg-white p-7 shadow-[var(--shadow-soft)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-bg-mist text-teal-600 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden={true} />
                  </div>

                  <h3 className="font-display text-xl font-bold text-ink-900">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600 md:text-base">
                    {item.description}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-bold uppercase tracking-[0.08em] text-teal-600 transition-colors group-hover:text-teal-700">
                    <span>Learn More</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden={true}
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
