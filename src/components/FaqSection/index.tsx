"use client";

import { useState } from "react";
import Link from "next/link";

interface FaqItem {
  q: string;
  a: string;
  isEasterEgg?: boolean;
}

const faqs: FaqItem[] = [
  {
    q: "What is FIRST Tech Challenge (FTC)?",
    a: "FIRST Tech Challenge is a global high-school robotics program where teams design, build, program, and drive custom 18-inch-cube robots to compete in alliance-based challenges while growing STEM outreach and engineering professionalism.",
  },
  {
    q: "Who are the Golden Dragons (FTC 772)?",
    a: "We are a fully student-led FTC team at the South Carolina Governor's School for Science & Mathematics (SCGSSM) in Hartsville, SC. With 20 years of team history, our students lead every subsystem—CAD, CNC fabrication, electronics, autonomous software, and community outreach.",
  },
  {
    q: "How do you share your engineering with other teams?",
    a: "All of our flagship robot CAD assemblies (Onshape) and competition codebases (GitHub) are published openly on our Open Source page, alongside community apps like DragonScouter and engineering workshops from BioBuzz Kickoff.",
  },
  {
    q: "Where does sponsor funding go?",
    a: "Every dollar supports raw metal, precision hardware, competition registration, championship travel for our 14-student roster, and free STEM outreach camps across South Carolina.",
  },
  {
    q: "How can my company sponsor or collaborate with FTC 772?",
    a: "Visit our Sponsors page to explore Silver, Gold, Platinum, and Mythic partnership tiers—or email contact@ftc772.org to connect directly with our student leadership and faculty mentor.",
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
            <div className="glass-panel rounded-[28px] p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
                <span className="text-[#FFBA24]">06</span> Questions
              </div>
              <h2
                className="text-4xl lowercase leading-[0.98] tracking-[0.06em] md:text-5xl"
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
                className="glass-btn-ghost mt-6 inline-flex !py-2.5 !px-5 !text-xs"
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
                  className={`glass-panel overflow-hidden rounded-[22px] transition-all duration-300 ${
                    isOpen ? "border-[#FFBA24]/40" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="relative z-10 flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="flex items-center gap-2.5 text-sm sm:text-base font-semibold text-white">
                      {item.isEasterEgg && (
                        <span className="rounded-full bg-[#FFBA24]/15 border border-[#FFBA24]/30 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-[#FFBA24]">
                          🐉 lab lore
                        </span>
                      )}
                      <span>{item.q}</span>
                    </span>
                    <span
                      className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sm text-[#FFBA24] transition-transform duration-300 ${
                        isOpen ? "rotate-45 bg-[#FFBA24]/15 border-[#FFBA24]/40" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="relative z-10 border-t border-white/10 px-6 pb-5 pt-3 text-sm leading-relaxed text-white/75">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
