"use client";
import SectionTitle from "../Common/SectionTitle";
import RobotInfoBox from "./RobotInfoBox";
import RobotRenderStage, { type RobotBounds } from "./RobotRenderStage";
import { useInView } from "@/hooks/useInView";
import { useMemo } from "react";

const VIPER_BOUNDS: RobotBounds = {
  naturalWidth: 1000,
  naturalHeight: 1000,
  x0: 131,
  y0: 93,
  x1: 841,
  y1: 924,
  heightScale: 1.03,
};

const Viper = () => {
  const observerOptions = useMemo(() => ({
    threshold: 0.1,
    rootMargin: "-35% 0px -35% 0px"
  }), []);
  const [ref, isInView] = useInView(observerOptions);

  const quickFacts = [
    { label: "Name", value: "Viper" },
    { label: "Status", value: "Disassembled" },
    { label: "Season", value: "2024-25 Into the Deep" },
    { label: "Drive", value: "goBILDA" },
  ];

  const schedule = [
    { title: "SC Midlands Scrim.", detail: "Competed" },
    { title: "SC Upstate Scrim.", detail: "Competed" },
    { title: "SC Midlands Qual.", detail: "Tournament Finalist, Inspire 1st" },
  ];

  const abilities = [
    "Compact goBILDA frame.",
    "Specimen and sample scoring capabilities.",
    "Precise claw-to-claw transfer.",
  ];

  return (
    <section id="viper" className="relative overflow-x-clip pt-14 md:pt-20 lg:pt-24">
      <div className="container relative z-10">
        <div className="border-b border-white/10 pb-14 md:pb-20 lg:pb-24">
          <div
            ref={ref}
            className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:items-start lg:gap-x-12 lg:gap-y-6 xl:gap-x-14"
          >
            <div className="order-1 min-w-0 lg:col-start-1 lg:row-start-1 [&_p]:max-w-[60ch]">
              <SectionTitle
                title="Viper"
                paragraph="Our goBILDA robot for the 2024-25 Into the Deep season. Viper was built compact to score samples and specimens quickly, named for its resemblance to a snake ready to strike."
                mb="0"
                width="100%"
                titleClassName="pb-[0.14em] pr-6 -mb-[0.14em]"
                gradientActive={isInView}
              />
            </div>

            <div className="order-2 relative z-0 flex items-center justify-center lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-28 lg:self-start lg:pt-4">
              <RobotRenderStage
                src="/images/robot/render/2025_poster.webp"
                alt="Viper CAD render"
                bounds={VIPER_BOUNDS}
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

export default Viper;
