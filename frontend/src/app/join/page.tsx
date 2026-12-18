import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { GetStarted } from "@/components/GetStarted";

export const metadata: Metadata = {
  title: "Create Free Workspace | VetProLine",
  description:
    "Join VetProLine free during early access ending Dec 31. No payment required. Works in any browser.",
};

export default function JoinPage() {
  return (
    <>
      <PageBanner
        eyebrow="EARLY ACCESS"
        title="Create Your Free Workspace."
        description="Start using VetProLine for patient records, appointments, billing, inventory, staff, and reports. Free during early access, ending Dec 31."
      />
      <GetStarted showHeader={false} />
    </>
  );
}
