import type { Metadata } from "next";
import { ArrowRight, Star } from "lucide-react";
import { TESTIMONIALS_SECTION, type TestimonialItem } from "@/data/content";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";
import { CtaBanner } from "@/components/CtaBanner";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Testimonials | VetProLine",
  description:
    "Hear how veterinary clinic teams use VetProLine for patient records, appointments, billing, and daily operations.",
};

const STAR_INDICES = [0, 1, 2, 3, 4] as const;

function StoryCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="flex flex-col justify-between rounded-[20px] border border-border-soft bg-white p-6 shadow-[var(--shadow-card)]">
      <div>
        <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
          {STAR_INDICES.map((starIndex) => (
            <Star
              key={starIndex}
              className="h-4 w-4 fill-amber-500 text-amber-500"
              aria-hidden="true"
            />
          ))}
        </div>
        <blockquote className="mt-4 text-base leading-relaxed text-ink-900">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <div className="mt-6 flex items-center gap-3.5 border-t border-border-soft pt-4">
        <div
          aria-hidden="true"
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold",
            item.avatarTone === "teal"
              ? "bg-teal-600 text-white"
              : "bg-amber-500 text-navy-950"
          )}
        >
          {item.initials}
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold text-ink-900">
            {item.name}
          </p>
          <p className="truncate text-xs font-medium text-teal-600">
            {item.role}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialsPage() {
  const allStories: TestimonialItem[] = [
    ...TESTIMONIALS_SECTION.topRow,
    ...TESTIMONIALS_SECTION.bottomRow,
  ];
  const featured = allStories[0];
  const remaining = allStories.slice(1);

  return (
    <>
      <PageBanner
        eyebrow="TESTIMONIALS"
        title="What Clinic Teams Say"
        description="Less paperwork. More patient care. See how veterinary clinics organize records, appointments, billing, and inventory in one workspace."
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
          {featured ? (
            <div className="mb-10 rounded-[22px] border border-teal-500/30 bg-white p-7 shadow-[var(--shadow-card)] md:p-10">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <span className="inline-block rounded-full bg-bg-mist px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-700">
                    Featured Clinic Story
                  </span>
                  <blockquote className="mt-4 font-display text-2xl font-extrabold leading-snug text-ink-900 md:text-3xl">
                    &ldquo;{featured.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="flex shrink-0 items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-600 font-display text-base font-bold text-white"
                  >
                    {featured.initials}
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-ink-900">
                      {featured.name}
                    </p>
                    <p className="text-sm font-semibold text-teal-600">
                      {featured.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {remaining.map((item) => (
              <StoryCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
