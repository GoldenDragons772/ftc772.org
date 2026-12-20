import { Metadata } from "next";
import ContactPageClient from "@/components/Contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact FTC 772 Golden Dragons, coach Dr. Parshall, and explore all 5 GSSM FIRST Tech Challenge robotics teams.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact | FTC 772 Golden Dragons",
    description:
      "Contact FTC 772 Golden Dragons, coach Dr. Parshall, and explore all 5 GSSM FIRST Tech Challenge robotics teams.",
    url: "/contact/",
    images: [{ url: "/images/og-preview.png", width: 1200, height: 630, alt: "FTC 772 Golden Dragons" }],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
