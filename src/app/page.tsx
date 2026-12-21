import ScrollUp from "@/components/Common/ScrollUp";
import Hero from "@/components/Hero";
import FieldSplit from "@/components/FieldSplit";
import PathCards from "@/components/PathCards";
import RecentRobots from "@/components/RecentRobots";
import InTheLab from "@/components/InTheLab";
import TeamsNetwork from "@/components/TeamsNetwork";
import OutreachSection from "@/components/OutreachSection";
import FaqSection from "@/components/FaqSection";
import SponsorBand, { PartnerMarquee } from "@/components/SponsorBand";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Golden Dragons — FTC 772",
  description:
    "Official website of the FTC 772 Golden Dragons Robotics Team from the SC Governor's School for Science & Mathematics.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <div className="relative overflow-x-clip bg-transparent">
        <div className="relative z-10">
          <Hero />
          <PartnerMarquee />
          <FieldSplit />
          <RecentRobots />
          <InTheLab />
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
