import type { Metadata, Viewport } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import { Providers } from "./providers";
import "node_modules/react-modal-video/css/modal-video.css";
import "../styles/index.css";
import AnimatedBackground from "@/components/AnimatedBackground";

import ChunkLoadRecovery from "@/components/Common/ChunkLoadRecovery";
import ScrollProgressBar from "@/components/Common/ScrollProgressBar";
import LiquidGlassFilters from "@/components/Common/LiquidGlassFilters";
import OffscreenAnimationPauser from "@/components/Common/OffscreenAnimationPauser";
import ScrollRevealObserver from "@/components/Common/ScrollRevealObserver";
import OroMascot from "@/components/Common/OroMascot";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080807",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ftc772.org"),
  title: {
    default: "Golden Dragons — FTC 772",
    template: "%s | FTC 772 Golden Dragons",
  },
  description:
    "Official website of FTC Team 772 Golden Dragons from the South Carolina Governor's School for Science & Mathematics in Hartsville, SC.",
  applicationName: "FTC 772 Golden Dragons",
  keywords: [
    "FTC 772",
    "Golden Dragons",
    "FIRST Tech Challenge",
    "GSSM Robotics",
    "South Carolina Robotics",
    "Hartsville SC",
  ],
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/logo/logo.png",
    shortcut: "/images/logo/logo.png",
    apple: "/images/logo/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ftc772.org/",
    siteName: "FTC 772 Golden Dragons",
    title: "Golden Dragons — FTC 772",
    description:
      "Student-run FIRST Tech Challenge robotics team at the SC Governor's School for Science & Mathematics. Building championship robots and open STEM tools.",
    images: [
      {
        url: "/images/og-preview.png",
        width: 1200,
        height: 630,
        alt: "FTC 772 Golden Dragons Robotics Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Golden Dragons — FTC 772",
    description:
      "Student-run FIRST Tech Challenge robotics team at GSSM in Hartsville, SC.",
    images: ["/images/og-preview.png"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en" data-scroll-behavior="smooth">
      <head>
        <link
          rel="preload"
          href="/fonts/montserrat-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>

      <body
        suppressHydrationWarning
        className="bg-[#080807] font-body text-white antialiased overflow-x-clip min-h-[100svh] w-full relative"
      >
        <LiquidGlassFilters />
        <OffscreenAnimationPauser />
        <ScrollRevealObserver />
        <ChunkLoadRecovery />
        <ScrollProgressBar />
        <AnimatedBackground />
        <Providers>
          <Header />
          {children}
          <Footer />
          <OroMascot />
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
