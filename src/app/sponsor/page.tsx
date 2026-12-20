import SponsorPageClient from "@/components/Sponsor/SponsorPageClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sponsors",
  description:
    "Explore our sponsorship packages (Silver $100-$499, Gold $500-$1,499, Platinum $1,500-$2,499, Mythic $2,500+) and support the FTC 772 Golden Dragons robotics team.",
  alternates: { canonical: "/sponsor/" },
  openGraph: {
    title: "Sponsors | FTC 772 Golden Dragons",
    description:
      "Support FTC 772 Golden Dragons with Silver, Gold, Platinum, or Mythic sponsorship packages.",
    url: "/sponsor/",
    images: [{ url: "/images/og-preview.png", width: 1200, height: 630, alt: "FTC 772 Golden Dragons" }],
  },
};

export default function SponsorsPage() {
  return <SponsorPageClient />;
}
