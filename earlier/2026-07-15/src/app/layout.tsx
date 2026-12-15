import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { BackToTop } from "@/components/back-to-top";
import { CommandMenu } from "@/components/command-menu";
import { Footer } from "@/components/footer";
import { CanvasCursor } from "@/components/canvas-cursor";
import { EasterEgg } from "@/components/easter-egg";
import { IdlePrefetch } from "@/components/idle-prefetch";
import { Navbar } from "@/components/navbar";
import { RevealObserver } from "@/components/reveal-observer";
import { RouteTransition } from "@/components/route-transition";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { profile, siteConfig } from "@/data/portfolio";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: "#070b14",
};

const isPreview = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Anant Arora · Full-stack & AI Developer",
    template: "%s · Anant Arora",
  },
  description: siteConfig.description,
  applicationName: "Anant Arora Portfolio",
  authors: [{ name: "Anant Arora" }],
  creator: "Anant Arora",
  keywords: [
    "Anant Arora",
    "student developer",
    "Next.js",
    "artificial intelligence",
    "agentic AI",
    "product development",
    "computer science",
    "mathematics",
  ],
  alternates: {
    canonical: siteConfig.url,
    types: {
      "application/rss+xml": [
        { url: "/rss.xml", title: "Anant Arora — Workbench Notes" },
      ],
    },
  },
  robots: isPreview
    ? { index: false, follow: false, noarchive: true }
    : { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: "Anant Arora",
    title: "Anant Arora · Full-stack & AI Developer",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Anant Arora · Full-stack & AI Developer",
    description: siteConfig.description,
  },
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteConfig.url,
  email: `mailto:${siteConfig.email}`,
  homeLocation: { "@type": "Country", name: "India" },
  alumniOf: [
    { "@type": "EducationalOrganization", name: "Silver Line Prestige School" },
  ],
  affiliation: [
    {
      "@type": "CollegeOrUniversity",
      name: "The Hong Kong Polytechnic University",
    },
  ],
  sameAs: [
    "https://github.com/anant-x",
    "https://www.linkedin.com/in/anant-arora-b3aab6269/",
  ],
  knowsAbout: [
    "Computer science",
    "Mathematics",
    "Artificial intelligence",
    "Web development",
    "Product development",
    "Automation",
    "Agentic AI workflows",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-svh bg-background text-foreground antialiased">
        <ThemeProvider>
          <RouteTransition />
          <RevealObserver />
          <CanvasCursor />
          <EasterEgg />
          <IdlePrefetch />
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Navbar />
          <div
            id="main-content"
            tabIndex={-1}
            className="min-h-[70svh] outline-none"
          >
            {children}
          </div>
          <Footer />
          <BackToTop />
          <CommandMenu />
          <Toaster position="bottom-center" />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
