"use client";
import SectionTitle from "../Common/SectionTitle";
import RobotInfoBox from "./RobotInfoBox";
import RobotRenderStage, { type RobotBounds } from "./RobotRenderStage";
import { useInView } from "@/hooks/useInView";
import { useMemo } from "react";

const HYDRA_BOUNDS: RobotBounds = {
  naturalWidth: 1200,
  naturalHeight: 1160,
  x0: 60,
  y0: 15,
  x1: 1114,
  y1: 1126,
  heightScale: 0.96,
};

const Hydra = () => {
  const observerOptions = useMemo(() => ({
    threshold: 0.1,
    rootMargin: "-35% 0px -35% 0px"
  }), []);
  const [ref, isInView] = useInView(observerOptions);

  const quickFacts = [
    { label: "Name", value: "Hydra" },
    { label: "Status", value: "Displayable" },
    { label: "Season", value: "2024-25 Into the Deep" },
    { label: "Drive", value: "Custom" },
  ];

  const schedule = [
    { title: "SC State Champ.", detail: "Tournament Finalist, Inspire 1st" },
    { title: "World Champ.", detail: "Division Semifinalist" },
    { title: "Chicago Robotics Invit.", detail: "Enrico Fermi Scouting Award" },
  ];

  const abilities = [
    "First ever Custom Robot designed in House.",
    "Quick Endgame hanging.",
    "Optimized Specimen Cycling Process.",
  ];

  return (
    <section id="hydra" className="relative overflow-x-clip pt-14 md:pt-20 lg:pt-24">
      <div className="container relative z-10">
        <div className="border-b border-white/10 pb-14 md:pb-20 lg:pb-24">
          <div
            ref={ref}
            className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:items-start lg:gap-x-12 lg:gap-y-6 xl:gap-x-14"
          >
            <div className="order-1 min-w-0 lg:col-start-1 lg:row-start-1 [&_p]:max-w-[60ch]">
              <SectionTitle
                title="Hydra"
                paragraph="Our first fully custom in-house robot, built for the 2024-25 Into the Deep season. Hydra evolved from Viper to cycle samples and specimens faster and climb reliably in endgame."
                mb="0"
                width="100%"
                titleClassName="pb-[0.14em] pr-6 -mb-[0.14em]"
                gradientActive={isInView}
              />
            </div>

            <div className="order-2 relative z-0 flex items-center justify-center lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-28 lg:self-start lg:pt-4">
              <RobotRenderStage
                src="/images/robot/render/Hydra_poster.webp"
                alt="Hydra CAD render"
                bounds={HYDRA_BOUNDS}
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

export default Hydra;
