import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "Privacy Policy | VetProLine",
  description:
    "VetProLine Privacy Policy aligned with the Nigeria Data Protection Act (NDPA 2023 / NDPR), EU GDPR, and US CCPA/CPRA.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageBanner
        eyebrow="DATA PROTECTION & PRIVACY"
        title="Privacy Policy"
        description="How VetProLine (Product of WebService Africa) collects, isolates, and protects clinic, staff, and pet owner data under NDPA 2023, GDPR, and CCPA/CPRA."
      />

      <section className="bg-bg-soft py-16 md:py-22">
        <div className="container-vet">
          <div className="mx-auto max-w-3xl space-y-8 rounded-[22px] border border-border-soft bg-white p-7 shadow-[var(--shadow-card)] sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
              Last Updated: December 2026
            </p>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-ink-900">
                1. Controller & Processor Roles
              </h2>
              <p className="text-sm leading-relaxed text-ink-600 md:text-base">
                For account registration, workspace administration, and direct
                website inquiries, WebService Africa (operating VetProLine) acts
                as the Data Controller. For patient records, veterinary clinical
                notes, appointments, invoices, and pet owner contact details
                entered into a clinic&apos;s workspace, the subscribing
                veterinary clinic is the Data Controller and VetProLine acts
                strictly as a Data Processor on the clinic&apos;s instructions.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-ink-900">
                2. Information We Process
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-600 md:text-base">
                <li>
                  <strong>Clinic & Staff Account Data:</strong> Full name,
                  business email address, clinic name, phone number, country,
                  and role assignments.
                </li>
                <li>
                  <strong>Clinic Operational & Patient Records:</strong> Pet
                  profiles, medical histories, treatments, follow-ups, billing
                  items, and pet owner contact details managed by the clinic.
                </li>
                <li>
                  <strong>Technical & Security Logs:</strong> Browser metadata
                  and access logs required to maintain workspace security,
                  prevent abuse, and ensure reliable service delivery.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-ink-900">
                3. Nigeria Data Protection Act (NDPA 2023 / NDPR)
              </h2>
              <p className="text-sm leading-relaxed text-ink-600 md:text-base">
                In accordance with the Nigeria Data Protection Act 2023 (NDPA)
                and the Nigeria Data Protection Regulation (NDPR), we process
                personal data lawfully, fairly, and transparently for specified
                purposes, apply appropriate technical and organizational
                isolation between clinic workspaces, and honor data subject
                rights to access, rectification, erasure, restriction, and
                portability.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-ink-900">
                4. European Union & UK GDPR Compliance
              </h2>
              <p className="text-sm leading-relaxed text-ink-600 md:text-base">
                Where the General Data Protection Regulation (EU GDPR / UK GDPR)
                applies, processing relies on contractual necessity (delivering
                the VetProLine workspace), legitimate interests (platform
                security and reliability), or explicit consent where required.
                Cross-border data transfers are safeguarded using recognized
                transfer mechanisms such as Standard Contractual Clauses (SCCs)
                and encryption in transit and at rest.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-ink-900">
                5. United States CCPA / CPRA Rights
              </h2>
              <p className="text-sm leading-relaxed text-ink-600 md:text-base">
                For residents covered by the California Consumer Privacy Act and
                California Privacy Rights Act (CCPA/CPRA), WebService Africa
                does not &ldquo;sell&rdquo; or &ldquo;share&rdquo; personal
                information for cross-context behavioral advertising. Eligible
                individuals may request disclosure of collected categories,
                correction of inaccurate information, or deletion of personal
                information without discrimination.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-ink-900">
                6. Retention, Isolation & Exercising Your Rights
              </h2>
              <p className="text-sm leading-relaxed text-ink-600 md:text-base">
                We retain account and workspace data only for as long as
                necessary to provide the VetProLine service, comply with legal
                obligations, or resolve disputes. Pet owners seeking to access
                or correct clinical records should contact their veterinary
                clinic directly; clinics and authorized users may submit privacy
                or data-export requests through our{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-teal-600 hover:text-teal-700"
                >
                  Contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
