import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Media",
  description:
    "Photos, match videos, robot reveals, and social updates from FTC 772 Golden Dragons.",
  alternates: { canonical: "/media/" },
  openGraph: {
    title: "Media | FTC 772 Golden Dragons",
    description:
      "Photos, match videos, robot reveals, and social updates from FTC 772 Golden Dragons.",
    url: "/media/",
    images: [{ url: "/images/og-preview.png", width: 1200, height: 630, alt: "FTC 772 Golden Dragons" }],
  },
};

export default function MediaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
