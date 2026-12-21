"use client";

import { useState, useMemo } from "react";
import Breadcrumb from "@/components/Common/Breadcrumb";
import {
  mediaData,
  INSTAGRAM_UNAUTH_LIMIT,
  YOUTUBE_CHANNEL_INFO,
} from "@/data/mediaData";

function MediaPreviewImage({
  src,
  alt,
  eager = false,
  className = "",
  label,
}: {
  src: string;
  alt: string;
  eager?: boolean;
  className?: string;
  label: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#18150f] via-[#0F0E0B] to-[#080807] p-6 text-center">
        <img
          src="/images/logo/logo.png"
          alt=""
          className="h-12 w-12 object-contain opacity-50 mb-3"
          aria-hidden="true"
        />
        <span className="font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.18em] text-[#FFBA24]/90">
          {label}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

const categories = [
  { id: "all", label: "All Media", count: mediaData.length },
  {
    id: "youtube",
    label: "YouTube Videos",
    count: mediaData.filter((m) => m.type === "youtube").length,
  },
  {
    id: "instagram",
    label: "Instagram Highlights",
    count: mediaData.filter((m) => m.type === "instagram").length,
  },
  {
    id: "vlog",
    label: "Competition Vlogs",
    count: mediaData.filter((m) => m.category === "vlog").length,
  },
  {
    id: "robot",
    label: "Robots & CAD",
    count: mediaData.filter((m) => m.category === "robot").length,
  },
  {
    id: "outreach",
    label: "Community Outreach",
    count: mediaData.filter((m) => m.category === "outreach").length,
  },
];

function getSortTimestamp(isoDate: string): number {
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(isoDate)
    ? `${isoDate}T00:00:00Z`
    : isoDate;
  return new Date(normalized).getTime();
}

export default function MediaPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [inlinePlayingId, setInlinePlayingId] = useState<string | null>(null);

  // Filter and sort deterministically chronologically
  const filteredAndSortedMedia = useMemo(() => {
    const indexById = new Map<string, number>();
    mediaData.forEach((item, idx) => indexById.set(item.id, idx));

    const query = searchQuery.trim().toLowerCase();
    const filtered = mediaData.filter((item) => {
      const matchesCategory =
        activeCategory === "all"
          ? true
          : activeCategory === "youtube"
            ? item.type === "youtube"
            : activeCategory === "instagram"
              ? item.type === "instagram"
              : item.category === activeCategory;

      const matchesSearch =
        query === ""
          ? true
          : item.title.toLowerCase().includes(query) ||
            item.subtitle.toLowerCase().includes(query) ||
            item.caption.toLowerCase().includes(query) ||
            item.author.toLowerCase().includes(query) ||
            (item.tags &&
              item.tags.some((t) => t.toLowerCase().includes(query)));

      return matchesCategory && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      const dateA = getSortTimestamp(a.isoDate);
      const dateB = getSortTimestamp(b.isoDate);
      if (dateA !== dateB) {
        return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
      }
      const idxA = indexById.get(a.id) ?? 0;
      const idxB = indexById.get(b.id) ?? 0;
      return sortOrder === "newest" ? idxA - idxB : idxB - idxA;
    });
  }, [activeCategory, searchQuery, sortOrder]);

  return (
    <div className="relative min-h-[100svh] overflow-x-clip bg-transparent">
      <div className="relative z-10">
        <Breadcrumb
          pageName="Media & Highlights"
          description="Chronological archive of FTC 772 competition vlogs, robot reveals, kickoff workshops, and verified Instagram posts."
          subtitle="Photos & Videos"
          subtitleClassName="font-sans normal-case [font-variant-caps:all-small-caps] text-xs font-semibold text-[#FFBA24] tracking-[0.26em]"
        />

        <div className="container sm:px-6 pb-24 sm:pb-28 pt-2">
          {/* ═══════════════════════════════════════════════════════ */}
          {/* CHANNEL SOCIAL STRIP                                  */}
          {/* ═══════════════════════════════════════════════════════ */}
          <div className="mb-8 sm:mb-10 grid gap-4 md:grid-cols-2 max-w-5xl mx-auto">
            {/* YouTube Channel Banner */}
            <a
              href="https://www.youtube.com/@GoldenDragons772"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group relative overflow-hidden rounded-[28px] p-4 sm:p-5 transition-all duration-300 hover:border-red-500/50 hover:shadow-[0_10px_30px_-10px_rgba(239,68,68,0.4)] flex items-center justify-between gap-3 sm:gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
            >
              <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-red-600/20 text-red-500 border border-red-500/30 group-hover:scale-[1.02] transition-transform">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h2 className="font-sans text-sm font-bold text-white group-hover:text-red-400 transition-colors truncate">
                    Golden Dragons [FTC <span className="font-num">772</span>]
                  </h2>
                  <p className="font-sans text-xs text-white/65 truncate">
                    <span>{YOUTUBE_CHANNEL_INFO.handle}</span> ·{" "}
                    <span className="[font-variant-caps:all-small-caps] font-medium tracking-[0.06em]">
                      YouTube (<span className="font-num">{YOUTUBE_CHANNEL_INFO.totalPublicUploads}</span> uploads)
                    </span>
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-red-500/15 border border-red-500/30 px-3 sm:px-3.5 py-1.5 font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.12em] text-red-300 inline-flex items-center gap-1 whitespace-nowrap flex-shrink-0 group-hover:bg-red-500 group-hover:text-white transition-all">
                Subscribe ↗
              </span>
            </a>

            {/* Instagram Profile Banner */}
            <a
              href="https://www.instagram.com/goldendragons772/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group relative overflow-hidden rounded-[28px] p-4 sm:p-5 transition-all duration-300 hover:border-pink-500/50 hover:shadow-[0_10px_30px_-10px_rgba(236,72,153,0.4)] flex items-center justify-between gap-3 sm:gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
            >
              <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-pink-600/20 text-pink-400 border border-pink-500/30 group-hover:scale-[1.02] transition-transform">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.13-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h2 className="font-sans text-sm font-bold text-white group-hover:text-pink-400 transition-colors truncate">
                    {INSTAGRAM_UNAUTH_LIMIT.handle}
                  </h2>
                  <p className="font-sans text-xs text-white/65 truncate">
                    GSSM Golden Dragons ·{" "}
                    <span className="[font-variant-caps:all-small-caps] font-medium tracking-[0.06em]">
                      Instagram
                    </span>
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-pink-500/15 border border-pink-500/30 px-3 sm:px-3.5 py-1.5 font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.12em] text-pink-300 inline-flex items-center gap-1 whitespace-nowrap flex-shrink-0 group-hover:bg-pink-500 group-hover:text-white transition-all">
                Follow ↗
              </span>
            </a>
          </div>

          {/* ═══════════════════════════════════════════════════════ */}
          {/* SEARCH, SORT & CATEGORY FILTER BAR                    */}
          {/* ═══════════════════════════════════════════════════════ */}
          <div className="mb-5 flex flex-col gap-3.5">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-3.5 sm:px-4 py-2 font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.1em] transition-all duration-300 flex items-center gap-1.5 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24] ${
                      isActive
                        ? "bg-[#FFBA24] text-black shadow-[0_0_20px_rgba(255,186,36,0.38)]"
                        : "bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`font-num rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none ${
                        isActive
                          ? "bg-black/20 text-black"
                          : "bg-white/10 text-white/70"
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Sorting and Search Bar */}
            <div className="flex flex-col xs:flex-row items-stretch xs:items-center justify-center gap-2.5 w-full max-w-2xl mx-auto">
              {/* Chronological Sort Toggle Button */}
              <button
                type="button"
                onClick={() =>
                  setSortOrder(sortOrder === "newest" ? "oldest" : "newest")
                }
                className="glass-pill flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.1em] text-white/90 hover:text-white hover:border-[#FFBA24] transition-all whitespace-nowrap flex-shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                title="Toggle Chronological Direction"
              >
                <span className="text-[#FFBA24]" aria-hidden="true">
                  ⇅
                </span>
                <span>
                  {sortOrder === "newest" ? "Newest First" : "Oldest First"}
                </span>
              </button>

              {/* Search Field */}
              <div className="relative flex-1 min-w-0">
                <input
                  type="text"
                  aria-label="Search media posts"
                  placeholder="Search media, CAD, vlogs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-white/15 bg-[#0F0E0B] py-2.5 pl-9 pr-9 font-sans text-xs sm:text-[13px] text-white placeholder-white/45 focus:border-[#FFBA24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24] transition-all"
                />
                <svg
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/45 pointer-events-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full text-white/65 hover:text-white hover:bg-white/10 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Collage Status Counter & Platform Access Note */}
          <div className="glass-panel glass-banner mb-7 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-2 xl:gap-4 rounded-[24px] xl:rounded-full px-5 sm:px-6 py-3.5 text-xs text-white/75">
            <span className="font-sans font-medium tracking-[0.04em]">
              Showing{" "}
              <strong className="font-num font-bold text-[#FFBA24]">
                {filteredAndSortedMedia.length}
              </strong>{" "}
              verified items (
              <span className="font-semibold [font-variant-caps:all-small-caps] tracking-[0.08em] text-[#FFBA24]">
                {sortOrder === "newest" ? "Newest → Oldest" : "Oldest → Newest"}
              </span>
              )
            </span>
            <span className="font-sans text-[11px] font-medium leading-relaxed text-white/65">
              All <span className="font-num font-semibold text-white/85">{YOUTUBE_CHANNEL_INFO.totalPublicUploads}</span> YouTube uploads · Latest{" "}
              <span className="font-num font-semibold text-white/85">{INSTAGRAM_UNAUTH_LIMIT.activeVerifiedPosts}</span> active of{" "}
              <span className="font-num font-semibold text-white/85">{INSTAGRAM_UNAUTH_LIMIT.totalPostsReported}</span> Instagram posts reachable without login ({INSTAGRAM_UNAUTH_LIMIT.previousHandle} unavailable)
            </span>
          </div>

          {/* ═══════════════════════════════════════════════════════ */}
          {/* SCROLLING MEDIA COLLAGE (MASONRY FEED)                */}
          {/* ═══════════════════════════════════════════════════════ */}
          <div className="media-collage-columns">
            {filteredAndSortedMedia.map((item, itemIdx) => {
              const isYouTube = item.type === "youtube";
              const isPlaying = inlinePlayingId === item.id;
              const isAboveFold = itemIdx < 10;

              if (isYouTube) {
                return (
                  <div
                    key={item.id}
                    data-iso-date={item.isoDate}
                    className="media-collage-card inline-block w-full align-top glass-panel relative overflow-hidden rounded-[26px] transition-[border-color,box-shadow] duration-200 ease-out hover:border-red-500/50 hover:shadow-[0_20px_45px_rgba(239,68,68,0.2)] group"
                  >
                    {/* Video / Player Container */}
                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                      {isPlaying ? (
                        <div className="relative h-full w-full">
                          <iframe
                            className="h-full w-full border-0"
                            src={`https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1&rel=0&modestbranding=1`}
                            title={item.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          />
                          {/* Close inline player button */}
                          <button
                            type="button"
                            aria-label="Close inline video"
                            onClick={() => setInlinePlayingId(null)}
                            className="absolute top-2.5 right-2.5 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-black/90 text-white/85 border border-white/20 text-xs hover:border-red-500 hover:text-red-400 transition-colors shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                            title="Close inline video"
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setInlinePlayingId(item.id)}
                          aria-label={`Play ${item.title} inline`}
                          className="relative block h-full w-full cursor-pointer text-left group/thumb focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                          title="Click to play video inline"
                        >
                          <MediaPreviewImage
                            src={`https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`}
                            alt={item.title}
                            eager={isAboveFold}
                            label="YouTube Video"
                            className="transition-transform duration-500 group-hover/thumb:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/35 group-hover/thumb:bg-black/15 transition-colors" />

                          {/* Centered Glowing Red Play Button */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-[0_0_24px_rgba(239,68,68,0.65)] group-hover/thumb:scale-110 transition-transform duration-300">
                              <svg
                                className="w-6 h-6 fill-current translate-x-0.5"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                              >
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          </div>

                          {/* Badges (zero nested backdrop-filter) */}
                          <span className="absolute bottom-3 left-3 rounded-full bg-black/85 px-3 py-1 font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.08em] text-white border border-white/15 flex items-center gap-1.5 shadow whitespace-nowrap">
                            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                            Play Video Inline
                          </span>
                          <span className="absolute top-3 right-3 rounded-full bg-red-600 px-2.5 py-1 font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.08em] text-white shadow flex items-center gap-1 whitespace-nowrap">
                            {item.youtubeKind === "short"
                              ? "YouTube Short"
                              : item.youtubeKind === "stream"
                                ? "Livestream"
                                : "YouTube"}
                          </span>
                        </button>
                      )}
                    </div>

                    {/* Video Info Content */}
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 text-xs text-white/65 mb-2.5">
                        <span className="min-w-0 font-sans font-semibold text-red-400 tracking-[0.02em] truncate">
                          {item.author}
                        </span>
                        <span className="flex items-center gap-1 font-num text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.06em] text-[#FFBA24] bg-white/5 border border-white/10 px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0">
                          <svg
                            className="w-3 h-3 text-[#FFBA24]"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          {item.date}
                        </span>
                      </div>

                      {/* Clickable Title directly linking to YouTube */}
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block font-sans text-[15px] sm:text-base font-bold text-white mb-1.5 leading-snug group-hover:text-red-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                      >
                        {item.title} ↗
                      </a>

                      <p className="font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.08em] text-white/60 mb-2.5">
                        {item.subtitle}
                      </p>

                      <p className="font-sans text-[13px] font-normal text-white/75 leading-relaxed mb-4 line-clamp-3">
                        {item.caption}
                      </p>

                      {/* Footer with Actions */}
                      <div className="pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-num text-[11px] font-medium [font-variant-caps:all-small-caps] tracking-[0.06em] text-white/60 min-w-0 truncate">
                          {item.stats}
                        </span>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setInlinePlayingId(isPlaying ? null : item.id)
                            }
                            className="font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.08em] text-white/85 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1.5 rounded-full transition-all whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                          >
                            {isPlaying ? "Close Player" : "▶ Play Inline"}
                          </button>
                          <a
                            href={item.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.08em] text-red-300 hover:text-white bg-red-600/20 hover:bg-red-600 border border-red-500/30 px-3 py-1.5 rounded-full transition-all inline-flex items-center gap-1 shadow whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                          >
                            <span>YouTube</span>
                            <span>↗</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              // ─── INSTAGRAM COLLAGE CARD ───
              return (
                <div
                  key={item.id}
                  data-iso-date={item.isoDate}
                  className="media-collage-card inline-block w-full align-top glass-panel relative overflow-hidden rounded-[26px] transition-[border-color,box-shadow] duration-200 ease-out hover:border-pink-500/50 hover:shadow-[0_20px_45px_rgba(236,72,153,0.2)] group"
                >
                  {/* Clickable Image leading to Instagram */}
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative w-full overflow-hidden bg-black/60 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <MediaPreviewImage
                        src={item.image || ""}
                        alt={item.title}
                        eager={isAboveFold}
                        label="Instagram Highlight"
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                      <div className="scrim-bottom-eased absolute inset-x-0 bottom-0 h-3/5 pointer-events-none" />
                      <div className="scrim-top-eased absolute inset-x-0 top-0 h-1/4 pointer-events-none" />

                      {/* Platform Badge */}
                      <span className="absolute top-3 right-3 rounded-full bg-pink-700 px-2.5 py-1 font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.08em] text-white shadow-md flex items-center gap-1 whitespace-nowrap">
                        Instagram
                      </span>

                      {/* Hover Overlay Prompt */}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                        <span className="rounded-full bg-pink-600/95 border border-pink-400 px-4 py-2 font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.1em] text-white shadow-xl flex items-center gap-1.5 scale-95 group-hover:scale-100 transition-transform whitespace-nowrap">
                          <span>View on Instagram</span>
                          <span>↗</span>
                        </span>
                      </div>
                    </div>
                  </a>

                  {/* Post Content */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-white/65 mb-2.5">
                      <span className="min-w-0 font-sans font-semibold text-pink-400 tracking-[0.02em] truncate">
                        {item.author}
                      </span>
                      <span className="flex items-center gap-1 font-num text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.06em] text-[#FFBA24] bg-white/5 border border-white/10 px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0">
                        <svg
                          className="w-3 h-3 text-[#FFBA24]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        {item.date}
                      </span>
                    </div>

                    {/* Clickable Title */}
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block font-sans text-[15px] sm:text-base font-bold text-white mb-1.5 leading-snug group-hover:text-pink-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                    >
                      {item.title} ↗
                    </a>

                    <p className="font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.08em] text-white/60 mb-2.5">
                      {item.subtitle}
                    </p>

                    <p className="font-sans text-[13px] font-normal text-white/75 leading-relaxed mb-4 line-clamp-3">
                      {item.caption}
                    </p>

                    {/* Tags */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {item.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="rounded-md bg-white/5 border border-white/10 px-2 py-0.5 font-sans text-[11px] font-medium [font-variant-caps:all-small-caps] tracking-[0.06em] text-[#FFBA24]/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Card Footer */}
                    <div className="pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-num text-[11px] font-medium [font-variant-caps:all-small-caps] tracking-[0.06em] text-white/60 min-w-0 truncate">
                        {item.stats}
                      </span>
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.08em] text-pink-300 hover:text-white bg-pink-600/20 hover:bg-pink-600 border border-pink-500/30 px-3 py-1.5 rounded-full transition-all inline-flex items-center gap-1 shadow whitespace-nowrap flex-shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
                      >
                        <span>Instagram</span>
                        <span>↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Empty state if search has no results */}
          {filteredAndSortedMedia.length === 0 && (
            <div className="glass-panel text-center py-16 sm:py-20 px-6 rounded-[34px] mt-6">
              <p className="font-display lowercase text-xl sm:text-2xl text-white mb-2 leading-[1.15]">
                No media items found
              </p>
              <p className="font-sans text-sm text-white/65 mb-5">
                No posts matched your search for &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="rounded-full bg-[#FFBA24] text-black px-5 py-2.5 font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em] hover:opacity-90 transition-opacity whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
