import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vetproline.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "VetProLine | Veterinary Practice Management Software",
  description:
    "Less paperwork. More patient care. Run your veterinary clinic from one secure browser workspace for records, appointments, procedures, and billing.",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "VetProLine",
    title: "VetProLine | Veterinary Practice Management Software",
    description:
      "Cloud veterinary practice management software for veterinary clinics in Africa. Product of WebService Africa.",
    images: [
      {
        url: "/assets/vetproline/02-hero-vet-dog-laptop.webp",
        width: 1200,
        height: 630,
        alt: "VetProLine veterinary practice management workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VetProLine | Veterinary Practice Management Software",
    description:
      "Less paperwork. More patient care. Cloud veterinary practice management software for clinics in Africa.",
    images: ["/assets/vetproline/02-hero-vet-dog-laptop.webp"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "VetProLine",
      url: SITE_URL,
      logo: `${SITE_URL}/assets/vetproline/01b-vetproline-logo-transparent.png`,
      parentOrganization: {
        "@type": "Organization",
        name: "WebService Africa",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "VetProLine",
      description:
        "Cloud veterinary practice management software for veterinary clinics in Africa.",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-ink-900 font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <LenisProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
