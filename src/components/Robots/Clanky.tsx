"use client";
import SectionTitle from "../Common/SectionTitle";
import RobotInfoBox from "./RobotInfoBox";
import RobotRenderStage, { type RobotBounds } from "./RobotRenderStage";
import { useInView } from "@/hooks/useInView";
import { useMemo } from "react";

const CLANKY_BOUNDS: RobotBounds = {
  naturalWidth: 1200,
  naturalHeight: 675,
  x0: 256,
  y0: 12,
  x1: 882,
  y1: 667,
  heightScale: 1.02,
};

const Clanky = () => {
  const observerOptions = useMemo(() => ({ 
    threshold: 0.1,
    rootMargin: "-35% 0px -35% 0px"
  }), []);
  const [ref, isInView] = useInView(observerOptions);

  const quickFacts = [
    { label: "Name", value: "Clanky" },
    { label: "Type", value: "Junior Bot" },
    { label: "Status", value: "Disassembled" },
    { label: "Season", value: "2025-26 Decode" },
    { label: "Drive", value: "goBILDA" },
  ];

  const schedule: Array<{ title: string; detail: string }> = [];

  const abilities = [
    "Completely built and programmed by 772 Juniors.",
    "Catapult-based scoring mechanism.",
    "Simplified drivetrain for rapid testing.",
  ];

  return (
    <section id="clanky" className="relative overflow-x-clip pt-14 md:pt-20 lg:pt-24">
      <div className="container relative z-10">
        <div className="border-b border-white/10 pb-14 md:pb-20 lg:pb-24">
          <div
            ref={ref}
            className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:items-start lg:gap-x-12 lg:gap-y-6 xl:gap-x-14"
          >
            <div className="order-1 min-w-0 lg:col-start-1 lg:row-start-1 [&_p]:max-w-[60ch]">
              <SectionTitle
                title="Clanky"
                paragraph="Our goBILDA junior bot for the 2025-26 Decode season, built and programmed by our juniors. It uses a simple catapult design for fast cycles between the human player zone and the goal."
                mb="0"
                width="100%"
                titleClassName="pb-[0.14em] pr-6 -mb-[0.14em]"
                gradientActive={isInView}
              />
            </div>

            <div className="order-2 relative z-0 flex items-center justify-center lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-28 lg:self-start lg:pt-4">
              <RobotRenderStage
                src="/images/robot/render/Clanky_poster.webp"
                alt="Clanky CAD render"
                bounds={CLANKY_BOUNDS}
              />
            </div>

            <div className="order-3 min-w-0 glass-panel relative z-10 rounded-[28px] p-6 sm:p-8 lg:col-start-1 lg:row-start-2">
              <RobotInfoBox
                quickFacts={quickFacts}
                schedule={schedule}
                abilities={abilities}
                emptyScheduleLabel="No competition history (Junior Bot)"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clanky;
