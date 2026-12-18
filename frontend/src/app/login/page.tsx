"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { loginSchema, type LoginInput } from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const [demoSignedInEmail, setDemoSignedInEmail] = useState<string | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginInput) => {
    // Prototype-only handler: validated & XSS-sanitized email ready for future auth endpoint.
    setDemoSignedInEmail(data.email);
  };

  return (
    <section className="bg-bg-soft py-16 md:py-24">
      <div className="container-vet">
        <div className="mx-auto max-w-md rounded-[22px] border border-border-soft bg-white p-7 shadow-[var(--shadow-card)] sm:p-9">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-bg-mist text-teal-600">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-600">
                WORKSPACE LOGIN
              </p>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink-900">
                Sign in to VetProLine
              </h1>
            </div>
          </div>

          {demoSignedInEmail ? (
            <div role="status" className="mt-7">
              <div className="rounded-2xl border border-teal-500/30 bg-bg-mist p-5">
                <div className="flex items-center gap-2 text-teal-700">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <p className="font-display text-base font-bold">
                    Demo Validation Passed
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  Prototype preview: credentials for{" "}
                  <span className="font-semibold text-ink-900">
                    {demoSignedInEmail}
                  </span>{" "}
                  were validated locally. Live clinic authentication is
                  connected in the production workspace environment.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => {
                    setDemoSignedInEmail(null);
                    reset();
                  }}
                >
                  Back to Login
                </Button>
                <Button href="/join" variant="primary" size="md">
                  Create Free Workspace
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-7 space-y-5"
            >
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-sm font-semibold text-ink-900"
                >
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="vet@yourclinic.com"
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "login-email-error" : undefined}
                  {...register("email")}
                  className={cn(
                    "mt-1.5 w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500/70 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20",
                    errors.email && "border-amber-500"
                  )}
                />
                {errors.email ? (
                  <p
                    id="login-email-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-teal-700"
                  >
                    {errors.email.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-sm font-semibold text-ink-900"
                >
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  aria-invalid={errors.password ? "true" : "false"}
                  aria-describedby={
                    errors.password ? "login-password-error" : undefined
                  }
                  {...register("password")}
                  className={cn(
                    "mt-1.5 w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500/70 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20",
                    errors.password && "border-amber-500"
                  )}
                />
                {errors.password ? (
                  <p
                    id="login-password-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-teal-700"
                  >
                    {errors.password.message}
                  </p>
                ) : null}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                className="w-full"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Sign In to Workspace
              </Button>
            </form>
          )}

          <div className="mt-6 border-t border-border-soft pt-5 text-center text-sm text-ink-600">
            New to VetProLine?{" "}
            <Link
              href="/join"
              className="font-semibold text-teal-600 hover:text-teal-700"
            >
              Create Free Workspace
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
