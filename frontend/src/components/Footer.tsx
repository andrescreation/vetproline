"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_FEATURE_LINKS,
  FOOTER_NEWSLETTER,
  FOOTER_QUICK_LINKS,
  SITE_BRAND,
  socialLinks,
  type SocialLinkItem,
} from "@/data/content";
import { newsletterSchema, type NewsletterInput } from "@/lib/validation";

function SocialIcon({ id }: { id: SocialLinkItem["id"] }) {
  switch (id) {
    case "linkedin":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "x":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "instagram":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />
        </svg>
      );
  }
}

/**
 * Dark navy site footer with brand summary, editable social links,
 * navigation columns, and Zod/XSS-validated Early Access Updates form.
 */
export function Footer() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (data: NewsletterInput) => {
    // Prototype-only handler: sanitized email is ready for future backend API wiring.
    setSubmittedEmail(data.email);
    reset();
  };

  const activeSocials = socialLinks.filter((item) => item.enabled);

  return (
    <footer className="bg-navy-950 text-white border-t border-white/10">
      <div className="container-vet py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              aria-label="VetProLine home"
            >
              <Image
                src={SITE_BRAND.logoPath}
                alt="VetProLine"
                width={168}
                height={43}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
              {SITE_BRAND.tagline}
            </p>

            {activeSocials.length > 0 ? (
              <div className="mt-6 flex items-center gap-3">
                {activeSocials.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-navy-900/70 text-white/80 transition-colors hover:border-cyan-400 hover:bg-navy-800 hover:text-cyan-400"
                  >
                    <SocialIcon id={item.id} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-cyan-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wide text-white">
              Features
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_FEATURE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-cyan-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-1 lg:gap-7">
              <div>
                <h3 className="font-display text-sm font-bold tracking-wide text-white">
                  Company
                </h3>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {FOOTER_COMPANY_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/75 transition-colors hover:text-cyan-400"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold tracking-wide text-white">
                  {FOOTER_NEWSLETTER.heading}
                </h3>
                <p className="mt-2 text-sm text-white/75">
                  {FOOTER_NEWSLETTER.description}
                </p>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="mt-4"
                >
                  <div className="flex items-center rounded-full border border-white/15 bg-navy-900/90 p-1 focus-within:border-cyan-400">
                    <label htmlFor="footer-early-access-email" className="sr-only">
                      Email address for early access updates
                    </label>
                    <input
                      id="footer-early-access-email"
                      type="email"
                      autoComplete="email"
                      placeholder={FOOTER_NEWSLETTER.placeholder}
                      aria-invalid={errors.email ? "true" : "false"}
                      aria-describedby={
                        errors.email ? "footer-email-error" : undefined
                      }
                      {...register("email")}
                      className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      aria-label={FOOTER_NEWSLETTER.submitLabel}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500 text-navy-950 transition-colors hover:bg-amber-400 disabled:opacity-50 cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {errors.email ? (
                    <p
                      id="footer-email-error"
                      role="alert"
                      className="mt-2 text-xs text-amber-400"
                    >
                      {errors.email.message}
                    </p>
                  ) : null}

                  {submittedEmail && !errors.email ? (
                    <p
                      role="status"
                      className="mt-2 flex items-center gap-1.5 text-xs text-cyan-400"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        Thanks! Updates preview recorded for {submittedEmail}.
                      </span>
                    </p>
                  ) : null}
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/65">{SITE_BRAND.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
