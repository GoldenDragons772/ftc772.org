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
import OroMascot from "@/components/Common/OroMascot";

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
        className="bg-[#080808] font-body text-white antialiased overflow-x-hidden min-h-screen w-full relative"
      >
        <LiquidGlassFilters />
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
