"use client";

import type { MouseEvent } from "react";
import { ArrowRight, Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { BellAnnouncement } from "@/components/BellAnnouncement";
import { HeroMedia, type HeroMediaProps } from "@/components/HeroMedia";
import { Button } from "@/components/ui/Button";
import { HERO_CONTENT } from "@/data/content";

interface HeroProps {
  mediaMode?: HeroMediaProps["mode"];
  mp4Src?: string;
  webmSrc?: string;
  poster?: string;
}

/**
 * Full-width VetProLine hero section with swappable HeroMedia layer,
 * signature BellAnnouncement, staggered entrance, and primary/secondary CTAs.
 */
export function Hero({
  mediaMode = "video",
  mp4Src = "/assets/vetproline/02-hero-vet.mp4",
  webmSrc,
  poster = HERO_CONTENT.imageSrc,
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const handleSeeHowItWorks = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("how-it-works");
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const entrance = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.5,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-navy-950 pt-20 pb-40 sm:min-h-[720px] sm:pt-28 sm:pb-48 lg:min-h-[780px] lg:pt-32 lg:pb-64"
    >
      <HeroMedia
        mode={mediaMode}
        mp4Src={mp4Src}
        webmSrc={webmSrc}
        poster={poster}
      />

      <div className="container-vet relative z-10">
        <div className="max-w-[620px]">
          <BellAnnouncement className="mb-5 sm:mb-6" />

          <motion.h1
            id="hero-heading"
            {...entrance(0.62)}
            className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-white"
          >
            {HERO_CONTENT.headline}
          </motion.h1>

          <motion.p
            {...entrance(0.7)}
            className="mt-5 max-w-[540px] text-base leading-relaxed text-white/85 sm:mt-6 sm:text-lg"
          >
            {HERO_CONTENT.subline}
          </motion.p>

          <motion.div
            {...entrance(0.78)}
            className="mt-8 flex flex-col gap-3.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <Button
              href={HERO_CONTENT.primaryCtaHref}
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              className="w-full sm:w-auto"
            >
              {HERO_CONTENT.primaryCtaLabel}
            </Button>

            <Button
              href={HERO_CONTENT.secondaryCtaHref}
              onClick={handleSeeHowItWorks}
              variant="secondary"
              size="lg"
              leftIcon={
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/55 bg-white/10">
                  <Play
                    className="h-3 w-3 fill-white text-white translate-x-[0.5px]"
                    aria-hidden="true"
                  />
                </span>
              }
              className="w-full sm:w-auto"
            >
              {HERO_CONTENT.secondaryCtaLabel}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
