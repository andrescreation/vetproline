"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validation";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const [submittedInquiry, setSubmittedInquiry] = useState<ContactInput | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      clinicName: "",
      subject: "Early Access Question",
      message: "",
    },
  });

  const onSubmit = (data: ContactInput) => {
    // Prototype-only handler: validated & XSS-sanitized inquiry ready for future API wiring.
    setSubmittedInquiry(data);
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500/70 transition-colors focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20";

  return (
    <>
      <PageBanner
        eyebrow="CONTACT"
        title="Talk to the VetProLine Team"
        description="Questions about early access, clinic onboarding, or data protection? Send a message to the VetProLine team at WebService Africa."
      />

      <section className="bg-bg-soft py-16 md:py-24">
        <div className="container-vet">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="rounded-[20px] border border-border-soft bg-white p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-7">
              {submittedInquiry ? (
                <div role="status" className="py-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-bg-mist text-teal-600">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-ink-900">
                    Inquiry Validated
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600 md:text-base">
                    Prototype preview: your{" "}
                    <span className="font-semibold text-ink-900">
                      {submittedInquiry.subject}
                    </span>{" "}
                    message from {submittedInquiry.email} passed validation and
                    sanitization. No external email was sent in this demo.
                  </p>
                  <div className="mt-6">
                    <Button
                      type="button"
                      variant="outline"
                      size="md"
                      onClick={() => {
                        setSubmittedInquiry(null);
                        reset();
                      }}
                    >
                      Send Another Message
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="block text-sm font-semibold text-ink-900"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Dr. Adaobi Okafor"
                        aria-invalid={errors.fullName ? "true" : "false"}
                        aria-describedby={
                          errors.fullName ? "contact-error-fullName" : undefined
                        }
                        {...register("fullName")}
                        className={cn(
                          inputClass,
                          errors.fullName && "border-amber-500"
                        )}
                      />
                      {errors.fullName ? (
                        <p
                          id="contact-error-fullName"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-teal-700"
                        >
                          {errors.fullName.message}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-ink-900"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@yourclinic.com"
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={
                          errors.email ? "contact-error-email" : undefined
                        }
                        {...register("email")}
                        className={cn(
                          inputClass,
                          errors.email && "border-amber-500"
                        )}
                      />
                      {errors.email ? (
                        <p
                          id="contact-error-email"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-teal-700"
                        >
                          {errors.email.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-clinicName"
                        className="block text-sm font-semibold text-ink-900"
                      >
                        Clinic Name (Optional)
                      </label>
                      <input
                        id="contact-clinicName"
                        type="text"
                        autoComplete="organization"
                        placeholder="Your veterinary clinic"
                        aria-invalid={errors.clinicName ? "true" : "false"}
                        {...register("clinicName")}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-semibold text-ink-900"
                      >
                        Topic
                      </label>
                      <select
                        id="contact-subject"
                        {...register("subject")}
                        className={inputClass}
                      >
                        <option value="Early Access Question">
                          Early Access Question
                        </option>
                        <option value="Clinic Onboarding">
                          Clinic Onboarding
                        </option>
                        <option value="Multi-Vet Team Setup">
                          Multi-Vet Team Setup
                        </option>
                        <option value="Data & Privacy Inquiry">
                          Data & Privacy Inquiry
                        </option>
                        <option value="General Support">General Support</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-ink-900"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="How can we help your clinic team?"
                      aria-invalid={errors.message ? "true" : "false"}
                      aria-describedby={
                        errors.message ? "contact-error-message" : undefined
                      }
                      {...register("message")}
                      className={cn(
                        inputClass,
                        errors.message && "border-amber-500"
                      )}
                    />
                    {errors.message ? (
                      <p
                        id="contact-error-message"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-teal-700"
                      >
                        {errors.message.message}
                      </p>
                    ) : null}
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    rightIcon={
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    }
                  >
                    Send Inquiry
                  </Button>
                </form>
              )}
            </div>

            <div className="space-y-5 rounded-[20px] border border-border-soft bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8 lg:col-span-5">
              <h2 className="font-display text-xl font-extrabold text-ink-900">
                WebService Africa &amp; Early Access
              </h2>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bg-mist text-teal-600">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-ink-900">
                    Free Early Access
                  </h3>
                  <p className="mt-1 text-sm text-ink-600">
                    Create your clinic workspace at no cost during early access,
                    ending Dec 31. No payment required.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bg-mist text-teal-600">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-ink-900">
                    Built for Clinics Across Africa
                  </h3>
                  <p className="mt-1 text-sm text-ink-600">
                    VetProLine is a product of WebService Africa, running 100%
                    in the browser on any desktop, tablet, or phone.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bg-mist text-teal-600">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-ink-900">
                    Dedicated Workspace Privacy
                  </h3>
                  <p className="mt-1 text-sm text-ink-600">
                    Each veterinary practice gets an isolated workspace so
                    patient and billing records remain private to your team.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
