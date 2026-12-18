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
      className="bg-white py-18 md:py-24"
    >
      <div className="container-vet">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-border-soft bg-bg-soft shadow-[var(--shadow-card)]">
              <Image
                src={BUILT_FOR_CLINICS_SECTION.imageSrc}
                alt={BUILT_FOR_CLINICS_SECTION.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <Reveal>
              <h2
                id="built-for-clinics-heading"
                className="font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-ink-900"
              >
                {BUILT_FOR_CLINICS_SECTION.heading}
              </h2>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
              {BUILT_FOR_CLINICS_SECTION.items.map((item, index) => {
                const Icon = BUILT_FOR_ICONS[item.icon];

                return (
                  <Reveal key={item.id} delay={index * 0.06}>
                    <div className="flex items-start gap-3.5">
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
