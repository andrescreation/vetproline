export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SocialLinkItem {
  id: "linkedin" | "x" | "instagram" | "facebook";
  label: string;
  href: string;
  enabled: boolean;
}

export const SITE_BRAND = {
  name: "VetProLine",
  tagline: "The modern veterinary workspace.",
  copyright: "© 2026 VetProLine. Product of WebService Africa.",
  logoPath: "/assets/vetproline/01b-vetproline-logo-transparent.png",
  ctaLabel: "Create Free Workspace",
  ctaHref: "/join",
} as const;

export const HERO_CONTENT = {
  announcement: "Free Early Access, Ends Dec 31",
  headline: "Less Paperwork. More Patient Care.",
  subline:
    "Run your veterinary clinic from one secure workspace for records, appointments, procedures and billing.",
  primaryCtaLabel: "Create Free Workspace",
  primaryCtaHref: "/join",
  secondaryCtaLabel: "See How It Works",
  secondaryCtaHref: "#how-it-works",
  imageSrc: "/assets/vetproline/02-hero-vet-dog-laptop.webp",
  imageAlt: "Veterinarian examining a dog with VetProLine open on a clinic laptop",
} as const;

export interface StatItem {
  id: string;
  value: number | string;
  suffix?: string;
  label: string;
  icon: "shield" | "clock" | "ban" | "monitor";
  animateCount: boolean;
}

export const STATS_ITEMS: StatItem[] = [
  {
    id: "workspace",
    value: 1,
    label: "Secure Workspace",
    icon: "shield",
    animateCount: true,
  },
  {
    id: "access",
    value: "24/7",
    label: "Clinic Access",
    icon: "clock",
    animateCount: false,
  },
  {
    id: "installs",
    value: 0,
    label: "Installs Needed",
    icon: "ban",
    animateCount: false,
  },
  {
    id: "browser",
    value: 100,
    suffix: "%",
    label: "Browser Based",
    icon: "monitor",
    animateCount: true,
  },
];

export interface FeatureCardItem {
  slug: string;
  title: string;
  description: string;
  icon: "records" | "calendar" | "receipt" | "package" | "users" | "reports";
}

export const FEATURES_SECTION = {
  eyebrow: "WHAT VETPROLINE DOES",
  title: "Everything Your Clinic Needs In One Place.",
  actionLabel: "View All Features",
  actionHref: "/features",
  items: [
    {
      slug: "patient-records",
      title: "Patient Records",
      description: "Histories, treatments and follow-ups in one place.",
      icon: "records",
    },
    {
      slug: "appointments",
      title: "Appointments",
      description: "Scheduling and today's visits at a glance.",
      icon: "calendar",
    },
    {
      slug: "billing",
      title: "Billing & Invoicing",
      description: "Payments and revenue without the paperwork.",
      icon: "receipt",
    },
    {
      slug: "inventory",
      title: "Inventory",
      description: "Know what is in stock, before you run out.",
      icon: "package",
    },
    {
      slug: "staff",
      title: "Staff",
      description: "Your whole team, organised in one workspace.",
      icon: "users",
    },
    {
      slug: "reports",
      title: "Reports",
      description: "Patient activity and performance, clearly shown.",
      icon: "reports",
    },
  ] satisfies FeatureCardItem[],
} as const;

export interface BuiltForClinicItem {
  id: string;
  title: string;
  description: string;
  icon: "lock" | "globe" | "file-search" | "shield" | "trending-up" | "map-pin";
}

export const BUILT_FOR_CLINICS_SECTION = {
  heading: "Built for Modern Pet Clinics",
  imageSrc: "/assets/vetproline/03-built-for-modern-pet-clinics-team.webp",
  imageAlt: "Veterinary clinic team collaborating in a modern pet clinic",
  items: [
    {
      id: "dedicated-workspace",
      title: "Dedicated Workspace",
      description: "A secure space for your clinic only.",
      icon: "lock",
    },
    {
      id: "clinic-everywhere",
      title: "Clinic Everywhere",
      description: "Access from any device, anywhere.",
      icon: "globe",
    },
    {
      id: "patient-history",
      title: "Patient History Simplified",
      description: "Find records quickly when it matters.",
      icon: "file-search",
    },
    {
      id: "secure-data",
      title: "Secure & Isolated Data",
      description: "Your clinic data stays private and protected.",
      icon: "shield",
    },
    {
      id: "performance-dashboard",
      title: "Performance Dashboard",
      description: "A clear view of your day and growth.",
      icon: "trending-up",
    },
    {
      id: "made-for-africa",
      title: "Made for African Clinics",
      description: "Designed around how local clinics work.",
      icon: "map-pin",
    },
  ] satisfies BuiltForClinicItem[],
} as const;

export interface WhoItsForCardItem {
  slug: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  row: "top" | "bottom";
}

export const WHO_ITS_FOR_SECTION = {
  eyebrow: "WHO IT'S FOR",
  title: "One Workspace for Every Clinic Team.",
  actionLabel: "Explore All Teams",
  actionHref: "/who-its-for",
  cards: [
    {
      slug: "pet-clinics",
      title: "Pet Clinics",
      description: "Everyday care for dogs and cats, organised.",
      imageSrc: "/assets/vetproline/04-who-pet-clinics.webp",
      imageAlt: "Veterinarian caring for a dog in a pet clinic",
      row: "top",
    },
    {
      slug: "growing-practices",
      title: "Growing Practices",
      description: "Tools that grow as your clinic grows.",
      imageSrc: "/assets/vetproline/05-who-growing-practices.webp",
      imageAlt: "Veterinary team working together in a growing practice",
      row: "top",
    },
    {
      slug: "multi-vet-teams",
      title: "Multi-Vet Teams",
      description: "Shared records keep everyone in sync.",
      imageSrc: "/assets/vetproline/06-who-multi-vet-teams.webp",
      imageAlt: "Multiple veterinarians collaborating around patient records",
      row: "top",
    },
    {
      slug: "clinic-owners",
      title: "Clinic Owners",
      description: "Clear oversight of operations and performance.",
      imageSrc: "/assets/vetproline/07-who-clinic-owners.webp",
      imageAlt: "Veterinary clinic owner reviewing clinic performance",
      row: "bottom",
    },
    {
      slug: "reception-billing",
      title: "Reception & Billing",
      description: "Smooth check-in, visits and payments.",
      imageSrc: "/assets/vetproline/08-who-reception-billing.webp",
      imageAlt: "Veterinary clinic reception and billing desk",
      row: "bottom",
    },
  ] satisfies WhoItsForCardItem[],
} as const;

export interface HowItWorksStepItem {
  step: number;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_SECTION = {
  eyebrow: "HOW IT WORKS",
  title: "Start in Three Simple Steps.",
  steps: [
    {
      step: 1,
      title: "Create your workspace",
      description: "Sign up free during early access. No payment required.",
    },
    {
      step: 2,
      title: "Add your clinic and patients",
      description:
        "Set up your clinic profile and bring your patient records into one place.",
    },
    {
      step: 3,
      title: "Run your day from the dashboard",
      description:
        "Appointments, procedures, billing and reports from one secure workspace.",
    },
  ] satisfies HowItWorksStepItem[],
} as const;

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  { label: "Features", href: "/features" },
  { label: "Who It's For", href: "/who-its-for" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Login", href: "/login" },
];

export const FOOTER_QUICK_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Who It's For", href: "/who-its-for" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Login", href: "/login" },
];

export const FOOTER_FEATURE_LINKS: NavLinkItem[] = [
  { label: "Patient Records", href: "/features#patient-records" },
  { label: "Appointments", href: "/features#appointments" },
  { label: "Billing", href: "/features#billing" },
  { label: "Inventory", href: "/features#inventory" },
  { label: "Reports", href: "/features#reports" },
];

export const FOOTER_COMPANY_LINKS: NavLinkItem[] = [
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_NEWSLETTER = {
  heading: "Early Access Updates",
  description: "Stay updated with insights and industry updates.",
  placeholder: "Enter your email",
  submitLabel: "Subscribe to early access updates",
} as const;

/**
 * TODO: Replace placeholder profile URLs with verified VetProLine social handles
 * or set `enabled: false` for any channel not yet active before client launch.
 */
export const socialLinks: SocialLinkItem[] = [
  {
    id: "linkedin",
    label: "VetProLine on LinkedIn",
    href: "https://linkedin.com",
    enabled: true,
  },
  {
    id: "x",
    label: "VetProLine on X",
    href: "https://x.com",
    enabled: true,
  },
  {
    id: "instagram",
    label: "VetProLine on Instagram",
    href: "https://instagram.com",
    enabled: true,
  },
  {
    id: "facebook",
    label: "VetProLine on Facebook",
    href: "https://facebook.com",
    enabled: true,
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  initials: string;
  role: string;
  avatarTone: "teal" | "amber";
  avatarUrl?: string;
}

// TODO: Confirm/replace prototype testimonials with client-approved quotes and photos before public launch
export const TESTIMONIALS_SECTION = {
  eyebrow: "TESTIMONIALS",
  title: "What Clinic Teams Say",
  topRow: [
    {
      id: "alli-oluwaseun",
      quote: "Patient records are finally in one place.",
      name: "Dr Alli Oluwaseun",
      initials: "AO",
      role: "ALLISMIC VET WORLD",
      avatarTone: "teal",
    },
    {
      id: "chidinma-okafor",
      quote: "Appointments and follow-ups are much easier.",
      name: "Chidinma Okafor",
      initials: "CO",
      role: "Reception Lead, Paws & Claws Vet Clinic",
      avatarTone: "amber",
    },
    {
      id: "tunde-adeyemi",
      quote: "Billing and invoices take minutes now.",
      name: "Dr. Tunde Adeyemi",
      initials: "TA",
      role: "Lead Vet, Lekki Companion Care",
      avatarTone: "teal",
    },
    {
      id: "amara-nwosu",
      quote: "I can check the clinic from anywhere.",
      name: "Amara Nwosu",
      initials: "AN",
      role: "Practice Manager, Savannah Vet Hospital",
      avatarTone: "amber",
    },
  ] satisfies TestimonialItem[],
  bottomRow: [
    {
      id: "samuel-mensah",
      quote: "Our team sees the same patient history.",
      name: "Dr. Samuel Mensah",
      initials: "SM",
      role: "Multi-Vet Clinic, Accra Pet Care",
      avatarTone: "amber",
    },
    {
      id: "kemi-adebayo",
      quote: "Inventory alerts help us restock early.",
      name: "Kemi Adebayo",
      initials: "KA",
      role: "Operations Manager, Victoria Island Vet",
      avatarTone: "teal",
    },
    {
      id: "ibrahim-musa",
      quote: "Daily reports show clinic performance clearly.",
      name: "Dr. Ibrahim Musa",
      initials: "IM",
      role: "Clinic Owner, Abuja Animal Wellness",
      avatarTone: "amber",
    },
    {
      id: "grace-eze",
      quote: "Less paperwork, more time with patients.",
      name: "Grace Eze",
      initials: "GE",
      role: "Veterinary Nurse, Greenfield Vet Centre",
      avatarTone: "teal",
    },
  ] satisfies TestimonialItem[],
} as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_SECTION = {
  eyebrow: "FAQ",
  title: "Frequently Asked Questions",
  items: [
    {
      id: "what-is-vetproline",
      question: "What is VetProLine?",
      answer:
        "VetProLine is cloud veterinary practice management software that brings patient records, appointments, procedures, billing and reports into one secure workspace for your clinic.",
    },
    {
      id: "install-anything",
      question: "Do I need to install anything?",
      answer:
        "No. VetProLine runs in your web browser on any device, so there is nothing to install.",
    },
    {
      id: "clinic-data-secure",
      question: "Is my clinic data secure?",
      answer:
        "Each clinic gets a dedicated, isolated workspace, so your patient records and clinic data stay private to your team.",
    },
    {
      id: "clinic-performing",
      question: "Can I see how my clinic is performing?",
      answer:
        "Yes. The dashboard and reports show patient activity, procedures and performance trends in one view.",
    },
    {
      id: "african-clinics",
      question: "Is it built for African clinics?",
      answer:
        "Yes. VetProLine is built around the realities of veterinary clinics in Africa and works from any device with a browser.",
    },
    {
      id: "early-access-include",
      question: "What does early access include?",
      answer:
        "During early access you can create a free workspace with no payment required. Early access ends Dec 31, and the VetProLine team will confirm the next steps with you.",
    },
  ] satisfies FaqItem[],
} as const;

export const CTA_BANNER = {
  heading: "Ready to Simplify Your Clinic Operations?",
  description: "Join early access and manage your clinic with confidence.",
  ctaLabel: "Create Free Workspace",
  ctaHref: "/join",
} as const;

export interface GetStartedFaqItem {
  id: string;
  title: string;
  summary: string;
  details: string;
  icon: "sparkles" | "credit-card" | "monitor" | "shield";
}

export const GET_STARTED_SECTION = {
  eyebrow: "GET STARTED",
  title: "Create Your Free Workspace.",
  subtitle:
    "Set up your veterinary clinic workspace in minutes. Free during early access, ending Dec 31.",
  submitLabel: "Create Free Workspace",
  countries: [
    "Nigeria",
    "Ghana",
    "Kenya",
    "South Africa",
    "Uganda",
    "Tanzania",
    "Rwanda",
    "Egypt",
    "Morocco",
    "Other",
  ],
  rightPanelHeading: "FAQ",
  rightPanelItems: [
    {
      id: "free-early-access",
      title: "Free during early access",
      summary: "Start today at no cost.",
      details:
        "Create your clinic workspace and explore patient records, appointments, billing, inventory, staff, and reports free of charge during early access ending Dec 31.",
      icon: "sparkles",
    },
    {
      id: "no-payment-required",
      title: "No payment required",
      summary: "No card needed to begin.",
      details:
        "You do not need to enter a debit or credit card to register your clinic workspace. Before early access concludes on Dec 31, the VetProLine team will confirm next steps with you.",
      icon: "credit-card",
    },
    {
      id: "works-on-any-device",
      title: "Works on any device",
      summary: "Phone, tablet or computer in your browser.",
      details:
        "VetProLine is 100% browser-based with zero software installs. Open your clinic workspace securely from desktop computers at reception, tablets in exam rooms, or phones on the move.",
      icon: "monitor",
    },
    {
      id: "product-webservice-africa",
      title: "Product of WebService Africa",
      summary: "Built for clinics across Africa.",
      details:
        "Designed around how veterinary clinics in Africa operate, with isolated multi-tenant clinic workspaces so your patient records and clinic data remain private to your team.",
      icon: "shield",
    },
  ] satisfies GetStartedFaqItem[],
} as const;

export interface FeatureDetailItem {
  slug: "patient-records" | "appointments" | "billing" | "inventory" | "staff" | "reports";
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  icon: "records" | "calendar" | "receipt" | "package" | "users" | "reports";
}

export const FEATURE_DETAILS: FeatureDetailItem[] = [
  {
    slug: "patient-records",
    title: "Patient Records",
    tagline: "Histories, treatments and follow-ups in one place.",
    description:
      "Keep every patient's medical timeline, vaccinations, procedures, clinical notes, and pet owner contact details organized in one searchable clinic workspace.",
    highlights: [
      "Complete pet profiles linked to owner contact records",
      "Structured visit notes, procedures, and treatment histories",
      "Fast lookup at reception or in the consultation room",
    ],
    icon: "records",
  },
  {
    slug: "appointments",
    title: "Appointments",
    tagline: "Scheduling and today's visits at a glance.",
    description:
      "Coordinate daily consultations, follow-up visits, and procedures so veterinarians and reception staff always see who is arriving next.",
    highlights: [
      "Clear daily schedule view for the whole clinic",
      "Quick visit booking and follow-up scheduling",
      "Smooth handoff from front-desk check-in to vet exam",
    ],
    icon: "calendar",
  },
  {
    slug: "billing",
    title: "Billing & Invoicing",
    tagline: "Payments and revenue without the paperwork.",
    description:
      "Generate clean invoices directly from consultations, treatments, and dispensed items while keeping payment records accurate and easy to audit.",
    highlights: [
      "Itemized clinic invoices linked to patient visits",
      "Clear tracking of paid and outstanding balances",
      "Reduced manual reconciliation at the end of the day",
    ],
    icon: "receipt",
  },
  {
    slug: "inventory",
    title: "Inventory",
    tagline: "Know what is in stock, before you run out.",
    description:
      "Monitor medications, vaccines, and clinic supplies in real time so your team can restock critical items before shortages disrupt care.",
    highlights: [
      "Centralized stock visibility across clinic supplies",
      "Early awareness when essential items run low",
      "Cleaner alignment between dispensed treatments and stock",
    ],
    icon: "package",
  },
  {
    slug: "staff",
    title: "Staff",
    tagline: "Your whole team, organised in one workspace.",
    description:
      "Bring veterinarians, veterinary nurses, receptionists, and practice managers into one shared workspace with clear roles and accountability.",
    highlights: [
      "Shared patient context across veterinarians and nurses",
      "Role-appropriate workspace access for your clinic team",
      "Consistent workflows across shifts and consultation rooms",
    ],
    icon: "users",
  },
  {
    slug: "reports",
    title: "Reports",
    tagline: "Patient activity and performance, clearly shown.",
    description:
      "Review daily visits, procedure volumes, and clinic revenue trends in one clear dashboard without compiling spreadsheets by hand.",
    highlights: [
      "At-a-glance overview of daily clinic activity",
      "Clear visibility into procedures and billing totals",
      "Actionable operational insights for clinic owners",
    ],
    icon: "reports",
  },
];

export interface WhoItsForDetailItem {
  slug: string;
  title: string;
  summary: string;
  description: string;
  benefits: string[];
  imageSrc: string;
  imageAlt: string;
}

export const WHO_ITS_FOR_DETAILS: WhoItsForDetailItem[] = [
  {
    slug: "pet-clinics",
    title: "Pet Clinics",
    summary: "Everyday care for dogs and cats, organised.",
    description:
      "Replace scattered paper folders and spreadsheets with one calm workspace built for companion-animal clinics handling consultations, vaccinations, and follow-ups.",
    benefits: [
      "Instant access to pet medical history during consultations",
      "Clean vaccination and follow-up tracking",
      "Simple browser access with zero local server maintenance",
    ],
    imageSrc: "/assets/vetproline/04-who-pet-clinics.webp",
    imageAlt: "Veterinarian caring for a dog in a pet clinic",
  },
  {
    slug: "growing-practices",
    title: "Growing Practices",
    summary: "Tools that grow as your clinic grows.",
    description:
      "Start with the essentials today and add more team members, higher appointment volume, and structured inventory tracking without switching systems.",
    benefits: [
      "Standardized records as patient volume increases",
      "Inventory tracking that prevents surprise stockouts",
      "Consistent billing as services expand",
    ],
    imageSrc: "/assets/vetproline/05-who-growing-practices.webp",
    imageAlt: "Veterinary team working together in a growing practice",
  },
  {
    slug: "multi-vet-teams",
    title: "Multi-Vet Teams",
    summary: "Shared records keep everyone in sync.",
    description:
      "Ensure every veterinarian and nurse sees the exact same treatment notes, prescriptions, and visit status when patients return or change hands.",
    benefits: [
      "Unified patient timeline visible to all treating vets",
      "Fewer missed details between shifts and exam rooms",
      "Clear procedure and follow-up handoffs",
    ],
    imageSrc: "/assets/vetproline/06-who-multi-vet-teams.webp",
    imageAlt: "Multiple veterinarians collaborating around patient records",
  },
  {
    slug: "clinic-owners",
    title: "Clinic Owners",
    summary: "Clear oversight of operations and performance.",
    description:
      "Stay connected to clinic performance from anywhere—reviewing daily patient activity, billing summaries, and team workflows from any browser.",
    benefits: [
      "Remote browser access from desktop, tablet, or phone",
      "Clear daily and periodic operational reports",
      "Isolated, private workspace dedicated to your clinic",
    ],
    imageSrc: "/assets/vetproline/07-who-clinic-owners.webp",
    imageAlt: "Veterinary clinic owner reviewing clinic performance",
  },
  {
    slug: "reception-billing",
    title: "Reception & Billing",
    summary: "Smooth check-in, visits and payments.",
    description:
      "Help front-desk teams welcome pet owners faster, keep today's appointment queue clear, and generate accurate invoices in minutes.",
    benefits: [
      "Fast client and pet lookup at the front desk",
      "Clear view of today's appointments and check-ins",
      "Streamlined invoicing with less end-of-day paperwork",
    ],
    imageSrc: "/assets/vetproline/08-who-reception-billing.webp",
    imageAlt: "Veterinary clinic reception and billing desk",
  },
];
