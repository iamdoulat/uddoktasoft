import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Red_Hat_Display, Space_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SocialSidebar } from "@/components/layout/SocialSidebar";
import { MotionProvider } from "@/components/shared/MotionProvider";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { InteractiveGridBackground } from "@/components/shared/InteractiveGridBackground";
import { ScrollToTopButton } from "@/components/shared/ScrollToTopButton";
import { TawkWidget } from "@/components/shared/TawkWidget";
import { BipSmsWidget } from "@/components/shared/BipSmsWidget";
import { buildOrganizationJsonLd, serializeJsonLd, SITE_CONFIG } from "@/lib/seo";

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-red-hat",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  applicationName: SITE_CONFIG.name,
  title: {
    default: `${SITE_CONFIG.name} — POS, School & E-commerce Software Company`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.searchDescription,
  // Explicit icon links. Google Search only supports raster favicons
  // (BMP, GIF, ICO, PNG, JPEG, PPM, TIFF) — it ignores SVG icons — so the PNG
  // entries are what make the logo show up next to a search result.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.searchDescription,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    type: "website",
    images: [
      {
        url: "/logos/uddokta-soft-logo.png",
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.searchDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = buildOrganizationJsonLd();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${redHatDisplay.variable} ${plusJakarta.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#F8FAF9] text-[#091627] dark:bg-[#041410] dark:text-[#F4F8F6]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgJsonLd) }}
        />
        <ThemeProvider>
          <MotionProvider>
            <InteractiveGridBackground variant="auto" fixed cellSize={56} />
            <SocialSidebar />
            <Header />
            <main className="relative z-10 flex-1">{children}</main>
            <div className="relative z-10">
              <Footer />
            </div>
            <ScrollToTopButton />
            <TawkWidget
              propertyId={process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID}
              widgetId={process.env.NEXT_PUBLIC_TAWK_WIDGET_ID}
            />
            <BipSmsWidget
              widgetKey={process.env.NEXT_PUBLIC_BIPSMS_WIDGET_KEY}
            />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
