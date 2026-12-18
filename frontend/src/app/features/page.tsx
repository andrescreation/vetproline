import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Package,
  Receipt,
  Users,
} from "lucide-react";
import { FEATURE_DETAILS, type FeatureDetailItem } from "@/data/content";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Features | VetProLine",
  description:
    "Explore VetProLine features: patient records, appointments, billing and invoicing, inventory, staff management, and clinic reports.",
};

function FeatureDetailIcon({ icon }: { icon: FeatureDetailItem["icon"] }) {
  const cls = "h-6 w-6 text-teal-600";
  switch (icon) {
    case "records":
      return <ClipboardList className={cls} aria-hidden="true" />;
    case "calendar":
      return <Calendar className={cls} aria-hidden="true" />;
    case "receipt":
      return <Receipt className={cls} aria-hidden="true" />;
    case "package":
      return <Package className={cls} aria-hidden="true" />;
    case "users":
      return <Users className={cls} aria-hidden="true" />;
    case "reports":
      return <BarChart3 className={cls} aria-hidden="true" />;
  }
}

export default function FeaturesPage() {
  return (
    <>
      <PageBanner
        eyebrow="WHAT VETPROLINE DOES"
        title="Everything Your Clinic Needs In One Place."
        description="One secure browser workspace for patient records, appointments, procedures, billing, inventory, staff, and reports. Free during early access, ending Dec 31."
        actions={
          <Button
            href="/join"
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
          >
            Create Free Workspace
          </Button>
        }
      />

      <section className="bg-bg-soft py-16 md:py-24">
        <div className="container-vet">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {FEATURE_DETAILS.map((feature) => (
              <article
                key={feature.slug}
                id={feature.slug}
                className="scroll-mt-24 flex flex-col justify-between rounded-[20px] border border-border-soft bg-white p-7 shadow-[var(--shadow-card)] transition-shadow duration-200 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-bg-mist">
                      <FeatureDetailIcon icon={feature.icon} />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-extrabold tracking-tight text-ink-900">
                        {feature.title}
                      </h2>
                      <p className="text-sm font-medium text-teal-600">
                        {feature.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-ink-600 md:text-base">
                    {feature.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-border-soft pt-5">
                    {feature.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink-900"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
