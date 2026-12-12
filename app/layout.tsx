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
  title: "Reflexeo | Agence SEO, Paid Media & Data",
  description:
    "Amplifiez votre impact digital avec Reflexeo, agence data-driven spécialisée en SEO technique, Meta Ads, Google Ads et croissance mesurable.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "Reflexeo",
    title: "Reflexeo | Agence SEO, Paid Media & Data",
    description:
      "Amplifiez votre impact digital avec Reflexeo, agence data-driven spécialisée en SEO technique, Meta Ads, Google Ads et croissance mesurable.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reflexeo | Agence SEO, Paid Media & Data",
    description:
      "Amplifiez votre impact digital avec Reflexeo, agence data-driven spécialisée en SEO technique, Meta Ads, Google Ads et croissance mesurable.",
  },
  icons: {
    icon: [
      {
        url: "/assets/aistudio/Gemini_Generated_Image_cz01y7cz01y7cz01_484aa721.jpeg",
        type: "image/jpeg",
      },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/assets/aistudio/Gemini_Generated_Image_cz01y7cz01y7cz01_484aa721.jpeg",
    apple: "/assets/aistudio/Gemini_Generated_Image_cz01y7cz01y7cz01_484aa721.jpeg",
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
