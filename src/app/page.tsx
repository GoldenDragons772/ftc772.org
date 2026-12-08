import ScrollUp from "@/components/Common/ScrollUp";
import Hero from "@/components/Hero";
import FieldSplit from "@/components/FieldSplit";
import PathCards from "@/components/PathCards";
import RecentRobots from "@/components/RecentRobots";
import TeamsNetwork from "@/components/TeamsNetwork";
import OutreachSection from "@/components/OutreachSection";
import FaqSection from "@/components/FaqSection";
import SponsorBand, { PartnerMarquee } from "@/components/SponsorBand";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Golden Dragons — FTC 772",
  description:
    "Official website of the FTC 772 Golden Dragons Robotics Team from the SC Governor's School for Science & Mathematics.",
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <div className="relative overflow-hidden bg-transparent">
        {/* Crisp Triangle-Mesh & Subtle Grid Background for Real Liquid Glass Refraction */}
        <div
          className="pointer-events-none fixed inset-0 bg-triangle-mesh bg-cover bg-top opacity-65"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none fixed inset-0 bg-dragon-grid bg-[length:48px_48px] opacity-35"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <Hero />
          <PartnerMarquee />
          <FieldSplit />
          <RecentRobots />
          <PathCards />
          <TeamsNetwork />
          <OutreachSection />
          <FaqSection />
          <SponsorBand />
        </div>
      </div>
    </>
  );
}
