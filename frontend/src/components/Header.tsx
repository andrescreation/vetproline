"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { HEADER_NAV_LINKS, SITE_BRAND } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * Sticky dark navy site header with desktop navigation, amber CTA,
 * scroll-triggered backdrop blur, and accessible mobile navigation drawer.
 */
export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-200",
        isScrolled
          ? "border-b border-white/10 bg-navy-950/92 shadow-[0_12px_32px_-12px_rgba(7,38,63,0.45)] backdrop-blur-md"
          : "bg-navy-950"
      )}
    >
      <div className="container-vet flex h-[76px] items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          aria-label="VetProLine home"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src={SITE_BRAND.logoPath}
            alt="VetProLine"
            width={164}
            height={42}
            priority
            className="h-9 w-auto object-contain sm:h-10"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {HEADER_NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-150",
                  isActive
                    ? "text-cyan-400"
                    : "text-white/85 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <Button
            href={SITE_BRAND.ctaHref}
            variant="primary"
            size="sm"
            rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
          >
            {SITE_BRAND.ctaLabel}
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/10 bg-navy-950/98 backdrop-blur-md lg:hidden"
        >
          <nav
            className="container-vet flex flex-col gap-1 py-5"
            aria-label="Mobile navigation"
          >
            {HEADER_NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors",
                    isActive
                      ? "bg-navy-900 text-cyan-400"
                      : "text-white/90 hover:bg-navy-900/70 hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 pt-3 border-t border-white/10">
              <Button
                href={SITE_BRAND.ctaHref}
                variant="primary"
                size="md"
                className="w-full"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                onClick={() => setMobileOpen(false)}
              >
                {SITE_BRAND.ctaLabel}
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
