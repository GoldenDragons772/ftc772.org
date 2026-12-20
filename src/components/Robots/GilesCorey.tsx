"use client";
import SectionTitle from "../Common/SectionTitle";
import RobotInfoBox from "./RobotInfoBox";
import RobotRenderStage, { type RobotBounds } from "./RobotRenderStage";
import { useInView } from "@/hooks/useInView";
import { useMemo } from "react";

const GILES_BOUNDS: RobotBounds = {
  naturalWidth: 1000,
  naturalHeight: 1000,
  x0: 27,
  y0: 108,
  x1: 977,
  y1: 903,
  heightScale: 0.96,
};

const GilesCorey = () => {
  const observerOptions = useMemo(() => ({
    threshold: 0.1,
    rootMargin: "-35% 0px -35% 0px"
  }), []);
  const [ref, isInView] = useInView(observerOptions);

  const quickFacts = [
    { label: "Name", value: "Giles Corey" },
    { label: "Status", value: "Disassembled" },
    { label: "Season", value: "2023-24 Centerstage" },
    { label: "Drive", value: "goBILDA" },
  ];

  const schedule = [
    { title: "SC Midlands Qual.", detail: "Tournament Finalist" },
    { title: "SC State Champ.", detail: "Tournament Champion" },
    { title: "World Champ.", detail: "Participant" },
    { title: "Maryland Tech Invit.", detail: "Participant" },
  ];

  const abilities = [
    "Capable of scoring on all parts of the backboard.",
    "Machine vision to detect the starting configuration.",
    "1 of 2 robots using a goBILDA chassis archetype at MTI.",
  ];
  return (
    <section id="gilescorey" className="relative overflow-x-clip pt-14 md:pt-20 lg:pt-24">
      <div className="container relative z-10">
        <div className="pb-20 md:pb-24 lg:pb-28">
          <div
            ref={ref}
            className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:items-start lg:gap-x-12 lg:gap-y-6 xl:gap-x-14"
          >
            <div className="order-1 min-w-0 lg:col-start-1 lg:row-start-1 [&_p]:max-w-[60ch]">
              <SectionTitle
                title="Giles Corey"
                // TODO(team-verify): HEAD called Giles Corey "the first ever robot built by the Golden Dragons in the 2023-24 season",
                // while Hero lists 20 Years Competing. Confirm how best to reconcile the two.
                paragraph="Our robot for the 2023-24 Centerstage season, built to score quickly and accurately. Named after a character from The Crucible because early on it needed weights to keep it from drifting."
                mb="0"
                width="100%"
                titleClassName="pb-[0.14em] pr-6 -mb-[0.14em]"
                gradientActive={isInView}
              />
            </div>

            <div className="order-2 relative z-0 flex items-center justify-center lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-28 lg:self-start lg:pt-4">
              <RobotRenderStage
                src="/images/robot/render/2024_poster.webp"
                alt="Giles Corey CAD render"
                bounds={GILES_BOUNDS}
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

export default GilesCorey;
