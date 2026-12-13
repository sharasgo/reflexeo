import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Bricolage_Grotesque, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-logo",
});

import JsonLd from "@/components/JsonLd";
import { createRootJsonLd, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Reflexeo — Acquisition digitale, SEO & Publicité",
  description:
    "Cabinet indépendant basé à Paris dédié à l'acquisition rentable : référencement naturel, campagnes Google & Meta Ads et mesure de performance.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "Reflexeo",
    title: "Reflexeo — Acquisition digitale, SEO & Publicité",
    description:
      "Cabinet indépendant basé à Paris dédié à l'acquisition rentable : référencement naturel, campagnes Google & Meta Ads et mesure de performance.",
    images: [
      {
        url: `${SITE_URL}/images/hero-architectural-monolith.jpg`,
        width: 1200,
        height: 630,
        alt: "Reflexeo — Cabinet d'acquisition digitale à Paris",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reflexeo — Acquisition digitale, SEO & Publicité",
    description:
      "Cabinet indépendant basé à Paris dédié à l'acquisition rentable : référencement naturel, campagnes Google & Meta Ads et mesure de performance.",
    images: [`${SITE_URL}/images/hero-architectural-monolith.jpg`],
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "any" },
      { url: "/favicon-32x32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png?v=3", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png?v=3", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=3",
    apple: [
      { url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" },
    ],
  },
};

import { ContactProvider } from "@/lib/contact-context";
import ContactModal from "@/components/ContactModal";
import CookieConsent from "@/components/CookieConsent";
import InteractiveBackground from "@/components/InteractiveBackground";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${plusJakarta.variable} ${bricolage.variable} ${mono.variable} ${syne.variable} antialiased`}
    >
      <body className="bg-[#F7F8FA] text-[#0B132B] min-h-screen selection:bg-[#1D4ED8] selection:text-white">
        <JsonLd data={createRootJsonLd()} />
        <InteractiveBackground />
        <ContactProvider>
          <div className="pt-20 md:pt-0">
            {children}
          </div>
          <ContactModal />
          <CookieConsent />
        </ContactProvider>
      </body>
    </html>
  );
}
