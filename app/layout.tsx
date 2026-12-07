
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";

import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { HOTEL_CONFIG } from "@/app/config/hotel";

import "./globals.css";

// Police principale : textes et paragraphes
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

// Police secondaire : code et éléments techniques
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Police élégante : titres et éléments de prestige
const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

// Métadonnées SEO
export const metadata: Metadata = {
  title: {
    default: HOTEL_CONFIG.name,
    template: `%s | ${HOTEL_CONFIG.name}`,
  },

  description: HOTEL_CONFIG.tagline,

  applicationName: HOTEL_CONFIG.name,

  openGraph: {
    title: HOTEL_CONFIG.name,
    description: HOTEL_CONFIG.tagline,
    locale: "fr_TD",
    type: "website",
  },
};

// Configuration de l'affichage mobile
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B3B2E",
};

// Structure principale de l'application
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`
        ${geistSans.variable}
        ${geistMono.variable}
        ${playfairDisplay.variable}
        h-full antialiased
      `}
    >
      <body className="min-h-full flex flex-col bg-hotel-cream text-hotel-charcoal">
        <Header />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
