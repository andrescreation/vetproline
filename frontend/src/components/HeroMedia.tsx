"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { HERO_CONTENT } from "@/data/content";
import { cn } from "@/lib/utils";

export interface HeroMediaProps {
  mode?: "image" | "video";
  imageSrc?: string;
  imageAlt?: string;
  mp4Src?: string;
  webmSrc?: string;
  poster?: string;
  className?: string;
}

/**
 * Swappable hero media layer supporting priority static image (default)
 * and muted background video with reduced-motion poster fallback.
 */
export function HeroMedia({
  mode = "image",
  imageSrc = HERO_CONTENT.imageSrc,
  imageAlt = HERO_CONTENT.imageAlt,
  mp4Src,
  webmSrc,
  poster = HERO_CONTENT.imageSrc,
  className,
}: HeroMediaProps) {
  const prefersReducedMotion = useReducedMotion();
  const showVideo = mode === "video" && !prefersReducedMotion && Boolean(mp4Src || webmSrc);

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden bg-navy-950",
        className
      )}
    >
      {showVideo ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          poster={poster}
          aria-hidden="true"
          className="h-full w-full object-cover object-[72%_25%] md:object-right"
        >
          {webmSrc ? <source src={webmSrc} type="video/webm" /> : null}
          {mp4Src ? <source src={mp4Src} type="video/mp4" /> : null}
        </video>
      ) : (
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 1.03 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-full"
        >
          <Image
            src={mode === "video" ? poster : imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_25%] md:object-right"
          />
        </motion.div>
      )}

      {/* Left-to-right navy gradient keeps white hero copy high-contrast while preserving the vet, dog, and laptop on the right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/88 via-45% to-navy-950/20 max-md:from-navy-950/95 max-md:via-navy-950/80 max-md:to-navy-950/45"
      />
      {/* Subtle bottom vignette for mobile readability and smooth transition into StatsBar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950/70 to-transparent"
      />
    </div>
  );
}
