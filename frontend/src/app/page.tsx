import { BuiltForClinics } from "@/components/BuiltForClinics";
import { CtaBanner } from "@/components/CtaBanner";
import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { GetStarted } from "@/components/GetStarted";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { StatsBar } from "@/components/StatsBar";
import { TestimonialsMarquee } from "@/components/TestimonialsMarquee";
import { WhoItsFor } from "@/components/WhoItsFor";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <Features />
      <BuiltForClinics />
      <WhoItsFor />
      <HowItWorks />
      <TestimonialsMarquee />
      <Faq />
      <CtaBanner />
      <GetStarted />
    </>
  );
}
