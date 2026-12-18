import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { WHO_ITS_FOR_DETAILS } from "@/data/content";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Who It's For | VetProLine",
  description:
    "Discover how VetProLine supports pet clinics, growing practices, multi-vet teams, clinic owners, and reception & billing staff.",
};

export default function WhoItsForPage() {
  return (
    <>
      <PageBanner
        eyebrow="WHO IT'S FOR"
        title="One Workspace for Every Clinic Team."
        description="Built around how veterinary clinics across Africa operate—giving veterinarians, receptionists, and clinic owners one shared source of truth."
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
        <div className="container-vet space-y-10">
          {WHO_ITS_FOR_DETAILS.map((team, index) => (
            <article
              key={team.slug}
              id={team.slug}
              className="scroll-mt-24 grid grid-cols-1 items-center gap-8 rounded-[22px] border border-border-soft bg-white p-6 shadow-[var(--shadow-card)] md:p-8 lg:grid-cols-12"
            >
              <div
                className={
                  index % 2 === 1
                    ? "lg:order-2 lg:col-span-5"
                    : "lg:col-span-5"
                }
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy-950">
                  <Image
                    src={team.imageSrc}
                    alt={team.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                className={
                  index % 2 === 1
                    ? "lg:order-1 lg:col-span-7"
                    : "lg:col-span-7"
                }
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-600">
                  CLINIC TEAM
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink-900 md:text-3xl">
                  {team.title}
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-teal-700 md:text-base">
                  {team.summary}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-600 md:text-base">
                  {team.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {team.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-ink-900"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
