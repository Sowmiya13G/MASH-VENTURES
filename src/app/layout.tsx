import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Analytics from "@/components/Analytics";
import MotionProvider from "@/components/ui/MotionProvider";
import Choreography from "@/components/ui/Choreography";
import JsonLd from "@/components/ui/JsonLd";
import Toaster from "@/components/ui/Toaster";
import { SITE } from "@/lib/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

// Display: Archivo variable, widened for an engineered, industrial voice.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

export const viewport: Viewport = {
  themeColor: "#0b0c0e",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "MASH VENTURES | Robot Characters for Events in Chennai & India",
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "MASH VENTURES",
    "mashventures",
    "MASH VENTURES Chennai",
    "robotic character experiences",
    "robot characters for events Chennai",
    "robot characters for events India",
    "robot mascot hire",
    "brand activation India",
    "mall activation robot",
    "product launch entertainment",
    "corporate event robot",
    "wedding robot entertainment",
    "experiential marketing India",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: SITE.url },
  // Icons come from src/app/favicon.ico, icon.png and apple-icon.png (Next.js file conventions).
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "MASH VENTURES | Robot Characters for Events in Chennai & India",
    description: SITE.description,
    images: [
      {
        url: "/mash-ventures-banner.jpg",
        width: 1200,
        height: 630,
        alt: "MASH VENTURES - Robotic Character Experiences in India",
        type: "image/jpeg",
      },
      {
        url: "/mash-logo.png",
        width: 600,
        height: 600,
        alt: "MASH VENTURES Logo",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MASH VENTURES | Robot Characters for Events in Chennai & India",
    description: SITE.description,
    images: ["/mash-ventures-banner.jpg"],
  },
  ...(SITE.gscVerification || SITE.bingVerification
    ? {
        verification: {
          ...(SITE.gscVerification ? { google: SITE.gscVerification } : {}),
          ...(SITE.bingVerification ? { other: { "msvalidate.01": SITE.bingVerification } } : {}),
        },
      }
    : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${archivo.variable} ${plex.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-mash-red focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Choreography />
          <Footer />
          <WhatsAppButton />
          <Toaster />
        </MotionProvider>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <Analytics />
      </body>
    </html>
  );
}
