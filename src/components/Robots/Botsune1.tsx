"use client";
import SectionTitle from "../Common/SectionTitle";
import RobotInfoBox from "./RobotInfoBox";
import RobotRenderStage, { type RobotBounds } from "./RobotRenderStage";
import { useInView } from "@/hooks/useInView";
import { useMemo } from "react";

const MIKU1_BOUNDS: RobotBounds = {
  naturalWidth: 1200,
  naturalHeight: 675,
  x0: 165,
  y0: 9,
  x1: 995,
  y1: 675,
  heightScale: 0.95,
};

const Botsune1 = () => {
  const observerOptions = useMemo(() => ({
    threshold: 0.1,
    rootMargin: "-35% 0px -35% 0px"
  }), []);
  const [ref, isInView] = useInView(observerOptions);

  const quickFacts = [
    { label: "Name", value: "Botsune Miku I" },
    { label: "Status", value: "In Service" },
    { label: "Season", value: "2025-26 Decode" },
    { label: "Drive", value: "Custom" },
  ];

  const schedule = [
    { title: "SC Midlands Qual.", detail: "Tournament Winner, Inspire 1st" },
    { title: "SC State Champ.", detail: "Tournament Winner, Inspire 1st" },
  ];

  const abilities = [
    "Spindexer design to sort artifacts on field.",
    "Turreted shooter for any-field scoring.",
    "MagSort system made to fire 3 artifacts in 0.5 seconds.",
  ];

  return (
    <section id="botsune" className="relative overflow-x-clip pt-14 md:pt-20 lg:pt-24">
      <div className="container relative z-10">
        <div className="border-b border-white/10 pb-14 md:pb-20 lg:pb-24">
          <div
            ref={ref}
            className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:items-start lg:gap-x-12 lg:gap-y-6 xl:gap-x-14"
          >
            <div className="order-1 min-w-0 lg:col-start-1 lg:row-start-1 [&_p]:max-w-[60ch]">
              <SectionTitle
                title="Botsune Miku I"
                paragraph="Our first custom robot of the 2025-26 Decode season. Miku I won both the SC Midlands Tournament and SC State Championship. It used a spindexer to sort artifacts on the field, a turreted shooter that aimed from anywhere, and a MagSort indexer capable of firing 3 artifacts in 0.5 seconds."
                mb="0"
                width="100%"
                titleClassName="pb-[0.14em] pr-6 -mb-[0.14em]"
                gradientActive={isInView}
              />
            </div>

            <div className="order-2 relative z-0 flex items-center justify-center lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-28 lg:self-start lg:pt-4">
              <RobotRenderStage
                src="/images/robot/render/Miku1_poster.webp"
                alt="Botsune Miku I CAD render"
                bounds={MIKU1_BOUNDS}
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

export default Botsune1;
