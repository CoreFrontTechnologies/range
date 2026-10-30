import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
  adjustFontFallback: false,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rangeconsulting.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RANGE — Performance Marketing Built Around Qualified Demand",
    template: "%s | RANGE",
  },
  description:
    "Range is a performance marketing practice focused on diagnosing and improving the relationship between advertising expenditure, lead generation, landing-page conversion, sales qualification and revenue growth.",
  keywords: [
    "Performance Marketing",
    "Paid Search Management",
    "Paid Social Architecture",
    "Lead Generation",
    "Landing Page Optimization",
    "Marketing Attribution",
    "Conversion Optimization",
    "Pipeline Qualification",
    "Revenue Growth Consultancy",
    "Unit Economics Marketing",
  ],
  authors: [{ name: "Range / Nxtfluencez LLC" }],
  creator: "Nxtfluencez LLC",
  publisher: "Nxtfluencez LLC",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "RANGE — Performance Marketing Built Around Qualified Demand",
    description:
      "Understand what is being measured before increasing what is being spent. Performance marketing built around qualified demand, measurable economics and decisions you can defend.",
    siteName: "RANGE",
  },
  twitter: {
    card: "summary_large_image",
    title: "RANGE — Performance Marketing & Revenue-Growth Consultancy",
    description:
      "Understand what is being measured before increasing what is being spent. Performance marketing built around qualified demand.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Range",
    legalName: "Nxtfluencez LLC",
    description:
      "Performance marketing and revenue-growth diagnosis practice focused on advertising expenditure, lead generation, landing pages, attribution, and sales pipeline qualification.",
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: "8 The Green, STE A",
      addressLocality: "Dover",
      addressRegion: "DE",
      postalCode: "19901",
      addressCountry: "US",
    },
    areaServed: "United States",
    serviceType: [
      "Paid Search and Paid Social Architecture",
      "Demand and Lead Generation",
      "Landing Pages and Conversion",
      "Attribution and Analytics",
      "Pipeline Qualification and Sales Handoff",
      "Growth Experiments and Unit-Economics Diagnosis",
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable} bg-[#FAF7F2]`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1917] antialiased selection:bg-[#B35022] selection:text-white">
        <Header />
        <main className="flex-1 pt-[76px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
