import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/Faq";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "FAQ | VetProLine",
  description:
    "Answers to common questions about VetProLine cloud veterinary practice management software, security, and free early access.",
};

export default function FaqPage() {
  return (
    <>
      <PageBanner
        eyebrow="SUPPORT & ANSWERS"
        title="Frequently Asked Questions"
        description="Clear answers on how VetProLine works, browser access, clinic data isolation, and free early access ending Dec 31."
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

      <Faq />
      <CtaBanner />
    </>
  );
}
