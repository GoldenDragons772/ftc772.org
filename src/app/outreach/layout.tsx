import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Outreach",
  description:
    "Explore FTC 772 Golden Dragons outreach initiatives: LearnFIRST, #FIRSTLikeaGirl, M.E. FIRST, our bilingual children's book, and South Carolina robot showcases.",
  alternates: { canonical: "/outreach/" },
  openGraph: {
    title: "Outreach | FTC 772 Golden Dragons",
    description:
      "LearnFIRST, #FIRSTLikeaGirl, M.E. FIRST, our bilingual children's book, and robot showcases across South Carolina.",
    url: "/outreach/",
    images: [{ url: "/images/og-preview.png", width: 1200, height: 630, alt: "FTC 772 Golden Dragons" }],
  },
};

export default function OutreachLayout({ children }: { children: React.ReactNode }) {
  return children;
}
