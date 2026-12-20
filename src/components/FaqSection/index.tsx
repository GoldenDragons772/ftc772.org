"use client";

import { useState } from "react";
import Link from "next/link";
import { ACTIVE_ROSTER_COUNT, TEAM_STATS } from "@/data/teamStats";

interface FaqItem {
  q: string;
  a: string;
  isEasterEgg?: boolean;
}

const faqs: FaqItem[] = [
  {
    q: "What is FIRST Tech Challenge (FTC)?",
    a: "A global robotics program for grades 7–12. Teams design, build, wire, and code an 18-inch-cube robot for a new game every season, play alliance matches, and share their engineering in the community.",
  },
  {
    q: "Who are the Golden Dragons (FTC 772)?",
    a: `A student-run team at the SC Governor's School for Science & Mathematics (SCGSSM) in Hartsville, SC. ${TEAM_STATS.yearsCompeting} years in, students handle every part of the program: CAD, fabrication, electronics, autonomous software, and outreach.`,
  },
  {
    q: "How do you share your engineering with other teams?",
    a: "Our robot CAD (Onshape) and competition codebases (GitHub) are public on the Open Source page, alongside DragonScouter, GDocs, and recorded talks from our BioBuzz Kickoff workshops.",
  },
  {
    q: "Where does sponsor funding go?",
    a: `Hardware and parts, travel and lodging, field elements, team merchandise, outreach handouts, and filming equipment for our ${ACTIVE_ROSTER_COUNT}-student roster.`,
  },
  {
    q: "How can my company sponsor or collaborate with FTC 772?",
    a: "Check our Sponsors page for Silver, Gold, Platinum, and Mythic tiers, or email contact@ftc772.org to talk directly with our captains and faculty coach.",
  },
  {
    q: "Is there really a dragon living in the robotics lab?",
    a: "Legally we can neither confirm nor deny. Officially, our pocket mascot Oro oversees battery charging, zip-tie rationing, and pre-finals morale. (Try clicking Oro in the bottom-left corner 5 times.)",
    isEasterEgg: true,
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-12 md:py-16">
      <div className="container relative z-10">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-start">
          {/* Left Sticky-style Intro (Hivemind layout) */}
          <div className="lg:sticky lg:top-28">
            <div>
              <div
                className="mb-4 flex items-center gap-3 text-[13px] font-semibold tracking-[0.16em] text-white/60"
                style={{ fontVariantCaps: "all-small-caps" }}
              >
                <span className="font-num text-[#FFBA24]">06</span> <span>Questions</span>
              </div>
              <h2
                className="text-[clamp(1.65rem,7.6vw,3rem)] md:text-5xl lowercase leading-[1.06] tracking-[0.06em] overflow-visible pr-2"
                style={{ fontFamily: '"Supercharge Expand", sans-serif' }}
              >
                <span className="text-white">frequently</span>
                <br />
                <span className="text-[#FFBA24]">asked.</span>
              </h2>
              <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-white/70">
                Still have questions about our team, community outreach, or sponsorship options?
                Feel free to email us anytime.
              </p>
              <Link
                href="mailto:contact@ftc772.org"
                className="glass-btn-ghost mt-6 inline-flex whitespace-nowrap !py-2.5 !px-5 !text-xs !normal-case"
              >
                contact@ftc772.org →
              </Link>
            </div>
          </div>

          {/* Right Smoked Liquid Glass Accordion */}
          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`glass-panel overflow-hidden rounded-[22px] transition-colors duration-300 ${
                    isOpen ? "border-[#FFBA24]/40" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-shelf-${idx}`}
                    className="relative z-10 flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left"
                  >
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm sm:text-base font-semibold text-white">
                      {item.isEasterEgg && (
                        <>
                          <span
                            className="flex-shrink-0 rounded-full bg-[#FFBA24]/15 border border-[#FFBA24]/30 px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.1em] text-[#FFBA24] whitespace-nowrap"
                            style={{ fontVariantCaps: "all-small-caps" }}
                          >
                            🐉 lab lore
                          </span>{" "}
                        </>
                      )}
                      <span>{item.q}</span>
                    </span>
                    <span
                      className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sm text-[#FFBA24] transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-45 bg-[#FFBA24]/15 border-[#FFBA24]/40" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    id={`faq-shelf-${idx}`}
                    data-open={isOpen ? "true" : "false"}
                    aria-hidden={!isOpen}
                    className={`shelf-collapse relative z-10 ${isOpen ? "" : "pointer-events-none"}`}
                  >
                    <div className="shelf-collapse-inner">
                      <div className="shelf-collapse-content max-w-[65ch] border-t border-white/10 px-5 sm:px-6 pb-5 pt-3.5 text-sm leading-relaxed text-white/75">
                        {item.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
