
import type { Metadata, Viewport } from "next";
import { Montserrat, Poppins } from "next/font/google";

import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { HOTEL_CONFIG } from "@/app/config/hotel";

import "./globals.css";

// Police des titres, menus et éléments importants
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

// Police des paragraphes et textes courants
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
      data-scroll-behavior="smooth"
      className={`
        ${montserrat.variable}
        ${poppins.variable}
        h-full antialiased
      `}
    >
      <body className="min-h-full flex flex-col bg-hotel-cream text-hotel-charcoal font-poppins">
        <Header />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
