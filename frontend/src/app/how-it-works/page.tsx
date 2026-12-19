import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "How It Works | VetProLine",
  description:
    "See how VetProLine takes your veterinary clinic from workspace setup to daily patient care, appointments, billing, and reporting in three simple steps.",
};

const WORKFLOW_STEPS = [
  {
    step: 1,
    title: "Create Your Workspace",
    summary: "Launch a private, browser-based home for your veterinary practice.",
    description:
      "Getting started takes less than two minutes and requires zero desktop software or server setup. Enter your clinic details, choose your country, and VetProLine provisions an isolated workspace dedicated strictly to your team, accessible from reception computers, exam-room tablets, or phones.",
    highlights: [
      "Zero software downloads or local server maintenance",
      "Isolated multi-tenant clinic data protection",
      "Instant access from any modern web browser",
    ],
    imageSrc: "/assets/vetproline/04-who-pet-clinics.webp",
    imageAlt: "Veterinarian reviewing pet patient details inside a clinic workspace",
  },
  {
    step: 2,
    title: "Add Your Clinic & Patients",
    summary: "Bring your veterinary team, pet profiles, and medical histories together.",
    description:
      "Invite your veterinarians, veterinary nurses, and front-desk receptionists into the same workspace with clear role access. Record pet profiles, vaccination schedules, consultation notes, and treatment histories so every staff member sees accurate, up-to-date patient information before an exam begins.",
    highlights: [
      "Unified pet medical histories, treatments, and follow-ups",
      "Shared access for multi-vet and reception teams",
      "Fast search across active and returning patients",
    ],
    imageSrc: "/assets/vetproline/03-built-for-modern-pet-clinics-team.webp",
    imageAlt: "Veterinary clinic team collaborating around a feline patient",
  },
  {
    step: 3,
    title: "Run Your Day from the Dashboard",
    summary: "Manage appointments, billing, stock, and performance in one view.",
    description:
      "Start each morning with a clear view of today's scheduled visits, active procedures, low-stock inventory alerts, and clinic revenue. Issue clean invoices after consultations, track payments without paper ledgers, and review daily reports from anywhere.",
    highlights: [
      "Real-time daily appointment queue and follow-up tracking",
      "Streamlined invoicing, payments, and inventory alerts",
      "Clear performance reports for clinic owners and managers",
    ],
    imageSrc: "/assets/vetproline/06-who-multi-vet-teams.webp",
    imageAlt: "Veterinary team reviewing clinic operations on a laptop dashboard",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <>
      <PageBanner
        eyebrow="HOW IT WORKS"
        title="Start in Three Simple Steps."
        description="From workspace creation to running your daily clinic operations from one dashboard, VetProLine keeps every team workflow connected."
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
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <article
                key={item.step}
                className="flex flex-col overflow-hidden rounded-[22px] border border-border-soft bg-white shadow-[var(--shadow-card)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <span className="inline-flex w-fit items-center rounded-full bg-bg-mist px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                    Step {item.step}
                  </span>

                  <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink-900">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-teal-700">
                    {item.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">
                    {item.description}
                  </p>

                  <ul className="mt-auto space-y-2.5 border-t border-border-soft pt-5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-ink-900"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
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
