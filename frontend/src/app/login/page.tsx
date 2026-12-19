"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { loginSchema, type LoginInput } from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

function MicrosoftIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#F25022" d="M1 1h10v10H1z" />
      <path fill="#7FBA00" d="M13 1h10v10H13z" />
      <path fill="#00A4EF" d="M1 13h10v10H1z" />
      <path fill="#FFB900" d="M13 13h10v10H13z" />
    </svg>
  );
}

export default function LoginPage() {
  const [demoSignedInEmail, setDemoSignedInEmail] = useState<string | null>(
    null
  );
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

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
    setSocialNotice(null);
    setDemoSignedInEmail(data.email);
  };

  return (
    <section className="flex min-h-[calc(100vh-160px)] items-center justify-center bg-bg-soft px-5 py-16 md:py-20">
      <div className="w-full max-w-[440px] rounded-[22px] border border-border-soft bg-white p-7 shadow-[var(--shadow-card)] sm:p-9">
        <div className="text-center">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink-900">
            Sign in to VetProLine
          </h1>
          <p className="mt-1.5 text-sm text-ink-600">
            Access your clinic workspace
          </p>
        </div>

        {demoSignedInEmail ? (
          <div role="status" className="mt-7">
            <div className="rounded-2xl border border-teal-500/30 bg-bg-mist p-5">
              <div className="flex items-center gap-2 text-teal-700">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <p className="font-display text-base font-bold">
                  Validation Passed
                </p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                Signed in as{" "}
                <span className="font-semibold text-ink-900">
                  {demoSignedInEmail}
                </span>
                .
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
          <>
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setSocialNotice("Google sign-in selected.")}
                aria-label="Continue with Google"
                className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border-soft bg-white text-sm font-semibold text-ink-900 transition-colors hover:border-teal-500 hover:bg-bg-soft"
              >
                <GoogleIcon />
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => setSocialNotice("Apple sign-in selected.")}
                aria-label="Continue with Apple"
                className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border-soft bg-white text-sm font-semibold text-ink-900 transition-colors hover:border-teal-500 hover:bg-bg-soft"
              >
                <AppleIcon />
                <span>Apple</span>
              </button>
              <button
                type="button"
                onClick={() => setSocialNotice("Microsoft sign-in selected.")}
                aria-label="Continue with Microsoft"
                className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border-soft bg-white text-sm font-semibold text-ink-900 transition-colors hover:border-teal-500 hover:bg-bg-soft"
              >
                <MicrosoftIcon />
                <span>Microsoft</span>
              </button>
            </div>

            {socialNotice ? (
              <p className="mt-2.5 text-center text-xs font-medium text-teal-700">
                {socialNotice}
              </p>
            ) : null}

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-border-soft" />
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                or
              </span>
              <div className="h-px flex-1 bg-border-soft" />
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-4"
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
                Sign In
              </Button>
            </form>
          </>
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
    </section>
  );
}
