"use client";
import SectionTitle from "../Common/SectionTitle";
import RobotInfoBox from "./RobotInfoBox";
import RobotRenderStage, { type RobotBounds } from "./RobotRenderStage";
import { useInView } from "@/hooks/useInView";
import { useMemo } from "react";

const MIKU2_BOUNDS: RobotBounds = {
  naturalWidth: 788,
  naturalHeight: 652,
  x0: 27,
  y0: 14,
  x1: 750,
  y1: 643,
  heightScale: 0.97,
};

const Botsune2 = () => {
  const observerOptions = useMemo(
    () => ({
      threshold: 0.1,
      rootMargin: "-35% 0px -35% 0px",
    }),
    []
  );
  const [ref, isInView] = useInView(observerOptions);

  const quickFacts = [
    { label: "Name", value: "Botsune Miku II" },
    { label: "Status", value: "Outreach Mode" },
    { label: "Season", value: "2025-26 Decode" },
    { label: "Drive", value: "Custom" },
  ];

  const schedule = [
    { title: "Canadian Rockies Premier Event", detail: "Champion and Control Award Winner" },
    { title: "World Champ.", detail: "Goodall Division, 8th Seed 2nd Pick" },
    // HEAD originally read "Multinational Tech Invit."; matches Maryland Tech Invitational in media/page.tsx (yt-6).
    { title: "Maryland Tech Invit.", detail: "18th Place (Qualifications)" },
  ];

  const abilities = [
    "Passthrough archetype for quick and efficient scoring.",
    "Turreted shooter for flexible autonomous and endgame scoring.",
    "Efficient close- and far-zone scoring.",
  ];

  return (
    <section id="miku2" className="relative overflow-x-clip pt-12 md:pt-16 lg:pt-20">
      <div className="container relative z-10">
        <div className="border-b border-white/10 pb-14 md:pb-20 lg:pb-24">
          <div
            ref={ref}
            className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:items-start lg:gap-x-12 lg:gap-y-6 xl:gap-x-14"
          >
            <div className="order-1 min-w-0 lg:col-start-1 lg:row-start-1 [&_p]:max-w-[60ch]">
              <SectionTitle
                title="Botsune Miku II"
                paragraph="Our second iteration robot for the 2025-26 Decode season. Miku II won the Canadian Rockies Premier Event and Control Award, and competed at the World Championship as the second pick of the 8th-seeded alliance in the Goodall Division. It evolved from Miku I with a passthrough archetype for faster scoring."
                mb="0"
                width="100%"
                titleClassName="pb-[0.14em] pr-6 -mb-[0.14em]"
                gradientActive={isInView}
              />
            </div>

            <div className="order-2 relative z-0 flex items-center justify-center lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-28 lg:self-start lg:pt-4">
              <RobotRenderStage
                src="/images/robot/render/Miku2_poster.webp"
                alt="Botsune Miku II CAD render"
                bounds={MIKU2_BOUNDS}
                priority
              />
            </div>

            <div className="order-3 min-w-0 glass-panel relative z-10 rounded-[28px] p-6 sm:p-8 lg:col-start-1 lg:row-start-2">
              <RobotInfoBox
                quickFacts={quickFacts}
                schedule={schedule}
                abilities={abilities}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Botsune2;
