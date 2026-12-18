import { z } from "zod";
import { sanitizeEmail, sanitizePhone, sanitizeText } from "./sanitize";

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "Email address must be 254 characters or fewer.")
    .regex(/^[^\r\n]*$/, "Invalid characters in email address.")
    .transform((val) => sanitizeEmail(val))
    .pipe(z.string().email("Please enter a valid email address.")),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const getStartedSchema = z.object({
  fullName: z
    .string()
    .trim()
    .transform((val) => sanitizeText(val))
    .pipe(
      z
        .string()
        .min(2, "Full name must be at least 2 characters.")
        .max(100, "Full name must be 100 characters or fewer.")
        .regex(
          /^[a-zA-Z\s\-'.]+$/,
          "Use letters, spaces, hyphens, apostrophes, or periods only."
        )
    ),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "Email address must be 254 characters or fewer.")
    .regex(/^[^\r\n]*$/, "Invalid characters in email address.")
    .transform((val) => sanitizeEmail(val))
    .pipe(z.string().email("Please enter a valid email address.")),
  clinicName: z
    .string()
    .trim()
    .transform((val) => sanitizeText(val))
    .pipe(
      z
        .string()
        .min(2, "Please enter your clinic name.")
        .max(120, "Clinic name must be 120 characters or fewer.")
    ),
  phone: z
    .string()
    .trim()
    .transform((val) => sanitizePhone(val))
    .pipe(
      z
        .string()
        .min(7, "Please enter a valid phone number.")
        .max(24, "Phone number must be 24 characters or fewer.")
        .regex(/^[+\d][\d\s\-]{6,23}$/, "Please enter a valid phone number.")
    ),
  country: z
    .string()
    .trim()
    .transform((val) => sanitizeText(val))
    .pipe(
      z
        .string()
        .min(2, "Please select or enter your country.")
        .max(80, "Country name must be 80 characters or fewer.")
    ),
});

export type GetStartedInput = z.infer<typeof getStartedSchema>;

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your workspace email.")
    .max(254, "Email address must be 254 characters or fewer.")
    .regex(/^[^\r\n]*$/, "Invalid characters in email address.")
    .transform((val) => sanitizeEmail(val))
    .pipe(z.string().email("Please enter a valid email address.")),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Password must be 128 characters or fewer."),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .transform((val) => sanitizeText(val))
    .pipe(
      z
        .string()
        .min(2, "Full name must be at least 2 characters.")
        .max(100, "Full name must be 100 characters or fewer.")
        .regex(
          /^[a-zA-Z\s\-'.]+$/,
          "Use letters, spaces, hyphens, apostrophes, or periods only."
        )
    ),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "Email address must be 254 characters or fewer.")
    .regex(/^[^\r\n]*$/, "Invalid characters in email address.")
    .transform((val) => sanitizeEmail(val))
    .pipe(z.string().email("Please enter a valid email address.")),
  clinicName: z
    .string()
    .trim()
    .transform((val) => sanitizeText(val))
    .pipe(
      z
        .string()
        .max(120, "Clinic name must be 120 characters or fewer.")
    )
    .optional()
    .or(z.literal("")),
  subject: z.enum([
    "Early Access Question",
    "Clinic Onboarding",
    "Multi-Vet Team Setup",
    "Data & Privacy Inquiry",
    "General Support",
  ]),
  message: z
    .string()
    .trim()
    .transform((val) => sanitizeText(val))
    .pipe(
      z
        .string()
        .min(10, "Message must be at least 10 characters.")
        .max(2000, "Message must be 2000 characters or fewer.")
    ),
});

export type ContactInput = z.infer<typeof contactSchema>;
