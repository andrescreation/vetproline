import Image from "next/image";
import {
  FileSearch,
  Globe,
  Lock,
  MapPin,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  BUILT_FOR_CLINICS_SECTION,
  type BuiltForClinicItem,
} from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

const BUILT_FOR_ICONS: Record<
  BuiltForClinicItem["icon"],
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  lock: Lock,
  globe: Globe,
  "file-search": FileSearch,
  shield: ShieldCheck,
  "trending-up": TrendingUp,
  "map-pin": MapPin,
};

/**
 * Two-column showcase pairing clinic team photography with six core platform strengths.
 */
export function BuiltForClinics() {
  return (
    <section
      aria-labelledby="built-for-clinics-heading"
      className="bg-bg-soft pb-18 pt-6 md:pb-24 md:pt-8"
    >
      <div className="container-vet">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <Reveal className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-[20px] border border-border-soft bg-white shadow-[var(--shadow-card)] lg:min-h-[460px]">
              <Image
                src={BUILT_FOR_CLINICS_SECTION.imageSrc}
                alt={BUILT_FOR_CLINICS_SECTION.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <Reveal>
              <h2
                id="built-for-clinics-heading"
                className="font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-ink-900"
              >
                {BUILT_FOR_CLINICS_SECTION.heading}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-600 md:text-base">
                Designed to replace scattered paper files and disconnected spreadsheets with one organized, browser-based clinic workspace.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {BUILT_FOR_CLINICS_SECTION.items.map((item, index) => {
                const Icon = BUILT_FOR_ICONS[item.icon];

                return (
                  <Reveal key={item.id} delay={index * 0.06} className="h-full">
                    <div className="flex h-full items-start gap-3.5 rounded-[16px] border border-border-soft bg-white p-4 shadow-[var(--shadow-soft)]">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bg-mist text-teal-600">
                        <Icon className="h-5 w-5" aria-hidden={true} />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-ink-900">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
