import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WHO_ITS_FOR_SECTION, type WhoItsForCardItem } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

interface WhoCardProps {
  card: WhoItsForCardItem;
  index: number;
  variant: "top" | "bottom";
}

function WhoCard({ card, index, variant }: WhoCardProps) {
  const isWide = variant === "bottom";

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <Link
        href={`/who-its-for#${card.slug}`}
        className={cn(
          "group relative block w-full overflow-hidden rounded-[20px] bg-navy-950 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]",
          isWide ? "aspect-[4/3] md:aspect-[16/10]" : "aspect-[4/3]"
        )}
      >
        <Image
          src={card.imageSrc}
          alt={card.imageAlt}
          fill
          sizes={
            isWide
              ? "(max-width: 767px) 100vw, 50vw"
              : "(max-width: 767px) 100vw, 33vw"
          }
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-950/92 via-navy-950/45 to-transparent transition-opacity duration-300 group-hover:opacity-95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-navy-950/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-7">
          <h3 className="font-display text-xl font-bold text-white md:text-2xl">
            {card.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-white/85 md:text-base">
            {card.description}
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-cyan-400 transition-colors group-hover:text-white">
            <span>Learn More</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden={true}
            />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

/**
 * Five-card audience mosaic (3 top, 2 wider bottom) using supplied clinic team photography.
 */
export function WhoItsFor() {
  const topCards = WHO_ITS_FOR_SECTION.cards.filter((c) => c.row === "top");
  const bottomCards = WHO_ITS_FOR_SECTION.cards.filter(
    (c) => c.row === "bottom"
  );

  return (
    <section
      id="who-its-for"
      aria-labelledby="who-its-for-heading"
      className="scroll-mt-24 bg-bg-soft py-18 md:py-24"
    >
      <div className="container-vet">
        <SectionHeading
          eyebrow={WHO_ITS_FOR_SECTION.eyebrow}
          title={WHO_ITS_FOR_SECTION.title}
          actionLabel={WHO_ITS_FOR_SECTION.actionLabel}
          actionHref={WHO_ITS_FOR_SECTION.actionHref}
          align="center"
          headingId="who-its-for-heading"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {topCards.map((card, index) => (
            <WhoCard key={card.slug} card={card} index={index} variant="top" />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {bottomCards.map((card, index) => (
            <WhoCard
              key={card.slug}
              card={card}
              index={topCards.length + index}
              variant="bottom"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
