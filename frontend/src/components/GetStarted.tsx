"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  Monitor,
  ShieldCheck,
} from "lucide-react";
import {
  GET_STARTED_SECTION,
  type GetStartedFaqItem,
} from "@/data/content";
import { getStartedSchema, type GetStartedInput } from "@/lib/validation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function GetStartedIcon({ icon }: { icon: GetStartedFaqItem["icon"] }) {
  const iconClass = "h-5 w-5 text-teal-600";
  switch (icon) {
    case "clock":
      return <Clock className={iconClass} aria-hidden="true" />;
    case "credit-card":
      return <CreditCard className={iconClass} aria-hidden="true" />;
    case "monitor":
      return <Monitor className={iconClass} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
  }
}

interface GetStartedProps {
  /** Optional override when rendered on the dedicated /join route */
  showHeader?: boolean;
}

/**
 * Early-access workspace creation form paired with an interactive FAQ right panel
 * featuring expandable + / - items.
 */
export function GetStarted({ showHeader = true }: GetStartedProps) {
  const [submittedData, setSubmittedData] = useState<GetStartedInput | null>(
    null
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [countryOpen, setCountryOpen] = useState(false);
  const countryDropdownRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<GetStartedInput>({
    resolver: zodResolver(getStartedSchema),
    defaultValues: {
      fullName: "",
      email: "",
      clinicName: "",
      phone: "",
      country: "Nigeria",
    },
  });

  const selectedCountry = watch("country");

  useEffect(() => {
    if (!countryOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(event.target as Node)
      ) {
        setCountryOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCountryOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [countryOpen]);

  const onSubmit = (data: GetStartedInput) => {
    // Prototype-only handler: validated & XSS-sanitized payload ready for future API integration.
    setSubmittedData(data);
  };

  const toggleFaqItem = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const inputBaseClass =
    "mt-1.5 w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500/70 transition-colors focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20";

  return (
    <section
      id="get-started"
      aria-labelledby="get-started-heading"
      className="scroll-mt-24 bg-bg-soft py-18 md:py-24"
    >
      <div className="container-vet">
        {showHeader ? (
          <SectionHeading
            eyebrow={GET_STARTED_SECTION.eyebrow}
            title={GET_STARTED_SECTION.title}
            description={GET_STARTED_SECTION.subtitle}
            align="left"
            headingId="get-started-heading"
          />
        ) : null}

        <div
          className={cn(
            "grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start",
            showHeader ? "mt-10 md:mt-12" : ""
          )}
        >
          {/* Left Panel: Workspace Creation Form */}
          <div className="rounded-[20px] border border-border-soft bg-white p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-7">
            {submittedData ? (
              <div role="status" className="py-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-bg-mist text-teal-600">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-ink-900">
                  Workspace Request Ready
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 md:text-base">
                  Prototype preview: your details for{" "}
                  <span className="font-semibold text-ink-900">
                    {submittedData.clinicName}
                  </span>{" "}
                  ({submittedData.email}) passed client-side validation and
                  sanitization. No data was stored on a server in this demo.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button
                    href="/join"
                    variant="primary"
                    size="md"
                    rightIcon={
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    }
                  >
                    Continue to Workspace Setup
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    onClick={() => {
                      setSubmittedData(null);
                      reset();
                    }}
                  >
                    Edit Details
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="get-started-fullName"
                      className="block text-sm font-semibold text-ink-900"
                    >
                      Full Name
                    </label>
                    <input
                      id="get-started-fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Dr. Adaobi Okafor"
                      aria-invalid={errors.fullName ? "true" : "false"}
                      aria-describedby={
                        errors.fullName ? "error-fullName" : undefined
                      }
                      {...register("fullName")}
                      className={cn(
                        inputBaseClass,
                        errors.fullName && "border-amber-500"
                      )}
                    />
                    {errors.fullName ? (
                      <p
                        id="error-fullName"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-teal-700"
                      >
                        {errors.fullName.message}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="get-started-email"
                      className="block text-sm font-semibold text-ink-900"
                    >
                      Email Address
                    </label>
                    <input
                      id="get-started-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@yourclinic.com"
                      aria-invalid={errors.email ? "true" : "false"}
                      aria-describedby={errors.email ? "error-email" : undefined}
                      {...register("email")}
                      className={cn(
                        inputBaseClass,
                        errors.email && "border-amber-500"
                      )}
                    />
                    {errors.email ? (
                      <p
                        id="error-email"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-teal-700"
                      >
                        {errors.email.message}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="get-started-clinicName"
                      className="block text-sm font-semibold text-ink-900"
                    >
                      Clinic Name
                    </label>
                    <input
                      id="get-started-clinicName"
                      type="text"
                      autoComplete="organization"
                      placeholder="Companion Care Veterinary Clinic"
                      aria-invalid={errors.clinicName ? "true" : "false"}
                      aria-describedby={
                        errors.clinicName ? "error-clinicName" : undefined
                      }
                      {...register("clinicName")}
                      className={cn(
                        inputBaseClass,
                        errors.clinicName && "border-amber-500"
                      )}
                    />
                    {errors.clinicName ? (
                      <p
                        id="error-clinicName"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-teal-700"
                      >
                        {errors.clinicName.message}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="get-started-phone"
                      className="block text-sm font-semibold text-ink-900"
                    >
                      Phone Number
                    </label>
                    <input
                      id="get-started-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+234 800 000 0000"
                      aria-invalid={errors.phone ? "true" : "false"}
                      aria-describedby={errors.phone ? "error-phone" : undefined}
                      {...register("phone")}
                      className={cn(
                        inputBaseClass,
                        errors.phone && "border-amber-500"
                      )}
                    />
                    {errors.phone ? (
                      <p
                        id="error-phone"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-teal-700"
                      >
                        {errors.phone.message}
                      </p>
                    ) : null}
                  </div>

                  <div ref={countryDropdownRef} className="relative">
                    <label
                      htmlFor="get-started-country-trigger"
                      className="block text-sm font-semibold text-ink-900"
                    >
                      Country
                    </label>
                    <input type="hidden" {...register("country")} />
                    <button
                      id="get-started-country-trigger"
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={countryOpen}
                      aria-controls="get-started-country-listbox"
                      aria-invalid={errors.country ? "true" : "false"}
                      onClick={() => setCountryOpen((prev) => !prev)}
                      className={cn(
                        inputBaseClass,
                        "flex cursor-pointer items-center justify-between text-left",
                        countryOpen && "border-teal-500 ring-2 ring-teal-500/20",
                        errors.country && "border-amber-500"
                      )}
                    >
                      <span className="truncate text-ink-900">
                        {selectedCountry || "Select country"}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-ink-500 transition-transform duration-200",
                          countryOpen && "rotate-180 text-teal-600"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {countryOpen ? (
                        <motion.ul
                          id="get-started-country-listbox"
                          role="listbox"
                          aria-label="Country"
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: -4 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -4 }
                          }
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className="absolute right-0 left-0 z-30 mt-2 max-h-60 overflow-y-auto rounded-xl border border-border-soft bg-white p-1.5 shadow-[var(--shadow-card)]"
                        >
                          {GET_STARTED_SECTION.countries.map((country) => {
                            const isSelected = selectedCountry === country;
                            return (
                              <li key={country} role="option" aria-selected={isSelected}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setValue("country", country, {
                                      shouldValidate: true,
                                    });
                                    setCountryOpen(false);
                                  }}
                                  className={cn(
                                    "flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors",
                                    isSelected
                                      ? "bg-bg-mist font-semibold text-teal-700"
                                      : "text-ink-900 hover:bg-bg-soft"
                                  )}
                                >
                                  <span>{country}</span>
                                  {isSelected ? (
                                    <Check
                                      className="h-4 w-4 shrink-0 text-teal-600"
                                      aria-hidden="true"
                                    />
                                  ) : null}
                                </button>
                              </li>
                            );
                          })}
                        </motion.ul>
                      ) : null}
                    </AnimatePresence>

                    {errors.country ? (
                      <p
                        id="error-country"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-teal-700"
                      >
                        {errors.country.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-7">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto"
                    rightIcon={
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    }
                  >
                    {GET_STARTED_SECTION.submitLabel}
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Right Panel: Interactive FAQ */}
          <div className="rounded-[20px] border border-border-soft bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8 lg:col-span-5">
            <h3 className="font-display text-xl font-extrabold tracking-tight text-ink-900 md:text-2xl">
              {GET_STARTED_SECTION.rightPanelHeading}
            </h3>

            <div className="mt-5 divide-y divide-border-soft">
              {GET_STARTED_SECTION.rightPanelItems.map((item) => {
                const isOpen = openFaqId === item.id;
                const triggerId = `get-started-faq-trigger-${item.id}`;
                const panelId = `get-started-faq-panel-${item.id}`;

                return (
                  <div key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaqItem(item.id)}
                      className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 rounded-lg py-1 text-left transition-colors hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                    >
                      <span className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bg-mist">
                          <GetStartedIcon icon={item.icon} />
                        </span>
                        <span>
                          <span className="block font-display text-sm font-bold text-ink-900 md:text-base">
                            {item.title}
                          </span>
                          <span className="block text-xs text-ink-500 md:text-sm">
                            {item.summary}
                          </span>
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={cn(
                          "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                          isOpen
                            ? "border-teal-500 bg-teal-600 text-white"
                            : "border-border-soft bg-bg-soft text-teal-600"
                        )}
                      >
                        <span className="h-0.5 w-3.5 rounded-full bg-current" />
                        <span
                          className={cn(
                            "absolute h-3.5 w-0.5 rounded-full bg-current transition-transform duration-200",
                            isOpen ? "rotate-90 scale-0" : "rotate-0 scale-100"
                          )}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.22,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pl-[54px] pr-2 pt-2 pb-1 text-sm leading-relaxed text-ink-600">
                            {item.details}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
