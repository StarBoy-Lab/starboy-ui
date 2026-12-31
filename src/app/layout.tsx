import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Suspense } from "react";
import { HolidayBanner } from "@/components/HolidayBanner";
import { NavigationProgress } from "@/components/NavigationProgress";
import { PageTransition } from "@/components/PageTransition";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/data/site";
import { christmasHatActive, holidayActive, newyearLogoActive, santaLogoActive } from "@/lib/holiday-active";
import { THEME_BG, themeBootScript } from "@/lib/theme";
import "./globals.css";
import "./liquid-glass.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.homeTagline,
  applicationName: site.name,
};

export const viewport: Viewport = {
  themeColor: THEME_BG.dark,
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const holiday = holidayActive();
  const santa = santaLogoActive() || christmasHatActive();
  const newyear = newyearLogoActive();
  return (
    <html
      lang="en"
      data-theme="dark"
      data-holiday={holiday ?? undefined}
      data-santa-logo={santa ? "1" : undefined}
      data-newyear-logo={newyear ? "1" : undefined}
      className={`${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-navy text-ink antialiased">
        <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <SiteHeader santa={santa} newyear={newyear} />
        {holiday ? <HolidayBanner id={holiday} /> : null}
        <Suspense fallback={null}>
          <NavigationProgress />
        </Suspense>
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
