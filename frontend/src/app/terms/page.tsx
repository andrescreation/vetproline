import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "Terms of Service | VetProLine",
  description:
    "Terms of Service for VetProLine veterinary practice management software, a product of WebService Africa.",
};

export default function TermsPage() {
  return (
    <>
      <PageBanner
        eyebrow="LEGAL"
        title="Terms of Service"
        description="Governing the use of VetProLine cloud veterinary practice management software, operated by WebService Africa."
      />

      <section className="bg-bg-soft py-16 md:py-22">
        <div className="container-vet">
          <div className="mx-auto max-w-3xl space-y-8 rounded-[22px] border border-border-soft bg-white p-7 shadow-[var(--shadow-card)] sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
              Last Updated: December 2026
            </p>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-ink-900">
                1. Agreement & Service Scope
              </h2>
              <p className="text-sm leading-relaxed text-ink-600 md:text-base">
                VetProLine is cloud veterinary practice management software
                developed and operated as a product of WebService Africa
                (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;). By
                creating a clinic workspace or accessing VetProLine, you agree
                to these Terms of Service on behalf of yourself and the
                veterinary practice you represent (&ldquo;Clinic&rdquo;).
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-ink-900">
                2. Early Access Program (Ends December 31)
              </h2>
              <p className="text-sm leading-relaxed text-ink-600 md:text-base">
                VetProLine is offered free of charge during the early access
                period, which ends on December 31. No payment card is required to
                create or use an early access workspace. Prior to the conclusion
                of early access, the VetProLine team will communicate applicable
                next steps and any commercial terms with clinic administrators in
                advance so clinics can decide whether to continue.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-ink-900">
                3. Multi-Tenant Clinic Data Ownership
              </h2>
              <p className="text-sm leading-relaxed text-ink-600 md:text-base">
                Each participating veterinary practice receives a dedicated,
                logically isolated workspace. Your Clinic retains full ownership
                and control over all patient records, clinical notes,
                appointments, billing records, inventory data, and pet owner
                information entered into your workspace. WebService Africa does
                not sell clinic or patient data to third parties.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-ink-900">
                4. Acceptable Clinical & Operational Use
              </h2>
              <p className="text-sm leading-relaxed text-ink-600 md:text-base">
                VetProLine is an administrative and practice management tool.
                Licensed veterinarians and clinic staff remain solely
                responsible for clinical diagnoses, prescriptions, medical
                decisions, and compliance with local veterinary regulatory
                standards. You agree to safeguard workspace login credentials
                and limit access to authorized clinic personnel.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-ink-900">
                5. Availability, Termination & Data Export
              </h2>
              <p className="text-sm leading-relaxed text-ink-600 md:text-base">
                We strive to maintain reliable 24/7 browser access and
                reasonable technical safeguards, while noting that early access
                features may evolve based on clinic feedback. Clinics may stop
                using the service or request workspace closure and data export at
                any time through our{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-teal-600 hover:text-teal-700"
                >
                  Contact page
                </Link>
                .
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-ink-900">
                6. Limitation of Liability
              </h2>
              <p className="text-sm leading-relaxed text-ink-600 md:text-base">
                To the maximum extent permitted by applicable law, VetProLine
                and WebService Africa provide the early access service on an
                &ldquo;as available&rdquo; basis and are not liable for indirect,
                incidental, or consequential damages arising from clinical
                decisions or temporary service interruptions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
