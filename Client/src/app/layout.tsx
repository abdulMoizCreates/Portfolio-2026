import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";

import { GrainOverlay } from "@/components/artifacts/GrainOverlay";
import { ViewportAtmosphere } from "@/components/artifacts/ViewportAtmosphere";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { ScrollProgress } from "@/components/primitives/ScrollProgress";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Abdul Moiz — Creative Technologist",
  description:
    "The portfolio of Abdul Moiz, a creative technologist building digital experiences through code, design and cinematic storytelling.",
};

export const viewport: Viewport = {
  themeColor: "#EDE6DE",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body>
        <SmoothScrollProvider>
          <SkipLink />
          <div id="top" />
          <ScrollProgress />
          <SiteHeader />
          {children}
          <ViewportAtmosphere />
          <GrainOverlay />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
