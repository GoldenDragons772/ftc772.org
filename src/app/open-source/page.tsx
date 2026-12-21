import Breadcrumb from "@/components/Common/Breadcrumb";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Open Source",
  description: "Explore FTC 772 Golden Dragons open source CADs, documentation, and GitHub repositories.",
  alternates: { canonical: "/open-source/" },
  openGraph: {
    title: "Open Source | FTC 772 Golden Dragons",
    description: "Explore FTC 772 Golden Dragons open source CADs, documentation, and GitHub repositories.",
    url: "/open-source/",
    images: [{ url: "/images/og-preview.png", width: 1200, height: 630, alt: "FTC 772 Golden Dragons" }],
  },
};

const smallCapsStyle: React.CSSProperties = {
  fontFamily: '"Montserrat", system-ui, sans-serif',
  fontVariantCaps: "all-small-caps",
};

const cads = [
  {
    name: "Botsune Miku II",
    season: "2025–26 Decode",
    link: "https://cad.onshape.com/documents/61f386a8d71adcb83098f8c3/w/9199250a2bd2a2ba5d99ddea/e/a43fcf9ead0a230abe681aaf",
    image: "/images/robot/render/Miku2_poster.webp",
    imgScale: "scale-100",
    desc: "Our 2025-26 Decode robot — Canadian Rockies Champion & Control Award winner. Ranked 24th globally with a top-20 autonomous.",
  },
  {
    name: "Botsune Miku I",
    season: "2025–26 Decode",
    link: "https://cad.onshape.com/documents/1f8d26aab061d6c4f00e75bb/w/78d2ae30230638e657c28646/e/c40911113f37b7450706c718",
    image: "/images/robot/render/Miku1_poster.webp",
    imgScale: "scale-100",
    desc: "First 2025-26 Decode iteration, featuring a spindexer and MagSort indexer.",
  },
  {
    name: "Hydra",
    season: "2024–25 Into the Deep",
    link: "https://cad.onshape.com/documents/5bb8a293581e33db99dc2191/w/27a3b07c31a9a496257a0aaf/e/bc6e29449637d0bddc340290",
    image: "/images/robot/render/Hydra_poster.webp",
    imgScale: "scale-100",
    desc: "First fully custom in-house chassis, built for 2024-25 Into the Deep.",
  },
  {
    name: "Viper",
    season: "2024–25 Into the Deep",
    link: "https://cad.onshape.com/documents/27f61ffb7fe9a5dead4bec75/w/5febf54cc1c5b292a19b8272/e/306040d0a124176dbb12131f",
    image: "/images/robot/render/2025_poster.webp",
    imgScale: "scale-[1.08]",
    desc: "2024-25 goBILDA build with claw-to-claw specimen and sample transfer.",
  },
  {
    name: "Giles Corey",
    season: "2023–24 Centerstage",
    link: "https://cad.onshape.com/documents/db188ed0eca815e818395ae0/w/e054d7bafd089f92932147e9/e/b7853eb5f72bab2bb2ef06e4",
    image: "/images/robot/render/2024_poster.webp",
    imgScale: "scale-[1.04]",
    desc: "Our 2023-24 Centerstage robot that took us to SC State Champs, Worlds, and MTI.",
  },
];

const repos = [
  {
    name: "Decode",
    tag: "2025–26 Season · Featured",
    desc: "2025-26 Decode codebase for FTC Team 772 at SCGSSM.",
    url: "https://github.com/GoldenDragons772/Decode",
  },
  {
    name: "IntoTheDeep",
    tag: "2024–25 Season",
    desc: "2024-25 Into the Deep codebase for FTC Team 772 at SCGSSM.",
    url: "https://github.com/GoldenDragons772/IntoTheDeep",
  },
  {
    name: "CenterStage",
    tag: "2023–24 Season",
    desc: "2023-24 Centerstage codebase for FTC Team 772 at SCGSSM.",
    url: "https://github.com/GoldenDragons772/CenterStage",
  },
  {
    name: "ftc772.org",
    tag: "Website Source",
    desc: "Source code for this website (Next.js static export).",
    url: "https://github.com/GoldenDragons772/ftc772.org",
  },
  {
    name: "GDocs",
    tag: "Documentation",
    desc: "Documentation site repository with our guides and handbooks.",
    url: "https://github.com/GoldenDragons772/GDocs",
  },
];

// TODO(team-verify): Confirm public status of `dragonpather` before re-enabling its tile.

const OpenSourcePage = () => {
  return (
    <div className="relative overflow-x-clip bg-transparent pb-24">
      <div className="relative z-10">
        <Breadcrumb
          pageName="Open Source"
          description="Public CAD assemblies, robot codebases, and documentation from the team."
          subtitle="Built in the open"
          subtitleClassName="text-[11px] sm:text-xs text-yellow font-semibold normal-case [font-variant-caps:all-small-caps] tracking-[0.22em] sm:tracking-[0.28em]"
        />

        <div className="container mx-auto px-4 sm:px-6 md:px-8 mt-10 md:mt-12 max-w-[1280px]">
          {/* GDocs Hero Banner */}
          <div className="mb-16 md:mb-20">
            <Link
              href="https://docs.ftc772.org"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-hero group relative w-full rounded-[2rem] overflow-hidden hover:border-primary/50 transition-transform duration-300 hover:-translate-y-1 p-6 sm:p-10 md:p-14 lg:p-16 flex flex-col items-center justify-center"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,186,36,0.10)_0%,rgba(255,186,36,0.03)_42%,transparent_74%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 w-full mb-5 sm:mb-6 transition-transform duration-300 group-hover:scale-[1.02] flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
                <div className="relative h-14 w-14 sm:h-20 sm:w-20 md:h-24 md:w-24 flex-shrink-0">
                  <img
                    src="/images/logo/logo.png"
                    alt="Golden Dragons"
                    className="h-full w-full object-contain drop-shadow-[0_0_28px_rgba(255,186,36,0.55)]"
                  />
                </div>
                <div className="text-center sm:text-left select-none">
                  <div
                    className="text-[clamp(2.25rem,6vw,4.5rem)] leading-none font-extrabold tracking-[0.06em] text-white"
                    style={{ fontFamily: '"Montserrat", system-ui, sans-serif' }}
                  >
                    <span className="text-[#FFBA24]">G</span>DOCS
                  </div>
                  <div
                    className="text-[11px] sm:text-xs md:text-sm tracking-[0.20em] sm:tracking-[0.26em] text-white/65 font-semibold mt-1.5"
                    style={smallCapsStyle}
                  >
                    Team Documentation &amp; Notebooks
                  </div>
                </div>
              </div>
              <div className="relative z-10 text-center max-w-3xl">
                <h3 className="font-names lowercase text-balance text-[clamp(1.05rem,1.85vw,1.5rem)] leading-[1.28] tracking-[0.04em] text-white/95 mb-3 group-hover:text-primary transition-colors overflow-visible px-1">
                  Golden Dragons Documentation Site
                </h3>
                <span className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-sm sm:text-base md:text-lg text-white/65 group-hover:text-white transition-colors">
                  <span>Explore our full documentation site at docs.ftc772.org</span>
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 opacity-70 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          </div>

          {/* Public Repositories Section */}
          <div className="mb-16 md:mb-20">
            <div className="flex items-center gap-4 sm:gap-6 mb-8 sm:mb-10">
              <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                <img
                  src="/images/logo/github.png"
                  alt="GitHub"
                  className="w-6 h-6 sm:w-8 sm:h-8 object-contain flex-shrink-0 opacity-95"
                />
                <h2 className="font-display text-[clamp(1.05rem,2.4vw,1.85rem)] font-normal text-white tracking-[0.04em] lowercase leading-[1.2] overflow-visible pr-2">
                  GitHub Repositories
                </h2>
              </div>
              <div className="divider-eased h-px flex-grow min-w-[20px]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
              {repos.map((repo, index) => (
                <Link
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`glass-panel group h-full rounded-[28px] p-6 sm:p-8 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 flex flex-col ${
                    index === 0 ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span
                      className="font-num text-[11px] font-semibold tracking-[0.16em] text-[#FFD876]/85"
                      style={smallCapsStyle}
                    >
                      {repo.tag}
                    </span>
                    <svg
                      className="w-5 h-5 flex-shrink-0 text-white/40 group-hover:text-primary transition-colors"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </div>
                  <h3 className="font-names text-[clamp(1.1rem,2vw,1.5rem)] font-normal text-white tracking-[0.06em] group-hover:text-primary transition-colors lowercase leading-[1.25] overflow-visible pr-2 break-words mb-3">
                    {repo.name}
                  </h3>
                  <p className="text-white/70 text-sm sm:text-base leading-relaxed font-normal flex-grow max-w-[60ch]">
                    {repo.desc}
                  </p>
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span
                      className="text-[11px] font-semibold tracking-[0.14em] text-white/55 group-hover:text-white transition-colors whitespace-nowrap"
                      style={smallCapsStyle}
                    >
                      View on GitHub
                    </span>
                    <span
                      className="text-sm text-white/55 group-hover:text-primary group-hover:translate-x-1 transition-all"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Public CADs Section */}
          <div>
            <div className="flex items-center gap-4 sm:gap-6 mb-8 sm:mb-10">
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 min-w-0">
                <img
                  src="/images/logo/onshape.png"
                  alt="OnShape"
                  className="h-5 sm:h-6 md:h-7 w-auto object-contain brightness-0 invert opacity-90 flex-shrink-0"
                />
                <h2 className="font-display text-[clamp(1.05rem,2.4vw,1.85rem)] font-normal text-white tracking-[0.04em] lowercase leading-[1.2] overflow-visible pr-2">
                  Public CADs
                </h2>
              </div>
              <div className="divider-eased h-px flex-grow min-w-[20px]" />
            </div>

            <div className="flex flex-col gap-6 sm:gap-8">
              {cads.map((cad) => (
                <div
                  key={cad.name}
                  className="glass-panel-strong grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 xl:gap-14 items-center rounded-[2rem] p-5 sm:p-7 lg:p-10 xl:p-12"
                >
                  {/* Image / Render Side */}
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-black/45 border border-white/10 flex items-center justify-center p-4 sm:p-6">
                    <div className="scrim-bottom-eased absolute inset-x-0 bottom-0 h-2/5 opacity-60 z-10 pointer-events-none" />
                    <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(circle_at_center,black_25%,transparent_75%)] pointer-events-none" />

                    <div className={`relative w-full h-full z-10 flex items-center justify-center ${cad.imgScale}`}>
                      <img
                        src={cad.image}
                        alt={`${cad.name} CAD`}
                        className="max-w-full max-h-full object-contain hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  </div>

                  {/* Text / Info Side */}
                  <div className="flex flex-col items-start min-w-0">
                    <div
                      className="font-num mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-[#FFD876]/90"
                      style={smallCapsStyle}
                    >
                      {cad.season}
                    </div>
                    <h3 className="font-names text-[clamp(1.55rem,3.4vw,3rem)] font-normal lowercase leading-[1.15] mb-4 sm:mb-5 tracking-[0.04em] overflow-visible pr-3 text-white">
                      {cad.name === "Botsune Miku II" ? (
                        <span className="gold-shine">{cad.name}</span>
                      ) : (
                        cad.name
                      )}
                    </h3>
                    <p className="text-white/75 text-sm sm:text-base lg:text-[17px] leading-relaxed mb-7 sm:mb-8 max-w-[52ch] font-normal">
                      {cad.desc}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <Link
                        href={cad.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-btn-solid !py-3 !px-6 sm:!px-7 !text-xs whitespace-nowrap"
                      >
                        <span>Open in OnShape</span>
                        <svg
                          className="w-4 h-4 flex-shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpenSourcePage;
