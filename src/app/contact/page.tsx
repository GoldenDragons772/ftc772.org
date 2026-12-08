import { Metadata } from "next";
import ContactPageClient from "@/components/Contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us | Golden Dragons (772)",
  description:
    "Contact FTC 772 Golden Dragons, coach Dr. Parshall, and explore all 5 GSSM FIRST Tech Challenge robotics teams.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
