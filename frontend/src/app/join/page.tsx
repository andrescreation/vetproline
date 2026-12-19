import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { GetStarted } from "@/components/GetStarted";

export const metadata: Metadata = {
  title: "Create Free Workspace | VetProLine",
  description:
    "Create your VetProLine clinic workspace for patient records, appointments, billing, inventory, staff, and reports.",
};

export default function JoinPage() {
  return (
    <>
      <PageBanner
        eyebrow="GET STARTED"
        title="Create Your Free Workspace."
        description="Start using VetProLine for patient records, appointments, billing, inventory, staff, and reports in one browser workspace."
      />
      <GetStarted showHeader={false} />
    </>
  );
}
