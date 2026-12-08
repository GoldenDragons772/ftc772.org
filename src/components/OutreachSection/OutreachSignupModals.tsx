"use client";

import React, { useEffect, useState } from "react";

export type OutreachModalType = "books" | "showcase" | null;

interface OutreachSignupModalsProps {
  activeModal: OutreachModalType;
  onClose: () => void;
}

export default function OutreachSignupModals({
  activeModal,
  onClose,
}: OutreachSignupModalsProps) {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  // Book Mailing List fields
  const [bookName, setBookName] = useState("");
  const [bookEmail, setBookEmail] = useState("");
  const [bookOrg, setBookOrg] = useState("");
  const [bookLanguage, setBookLanguage] = useState("Both Editions (English & German)");
  const [bookNotes, setBookNotes] = useState("");

  // Robot Showcase fields
  const [schoolName, setSchoolName] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [gradeLevel, setGradeLevel] = useState("Elementary School");
  const [visitFormat, setVisitFormat] = useState("FTC 772 visits our school");
  const [showcaseNotes, setShowcaseNotes] = useState("");

  useEffect(() => {
    setSubmitted(false);
    setCopied(false);
  }, [activeModal]);

  useEffect(() => {
    if (!activeModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const isBooks = activeModal === "books";

  const subject = isBooks
    ? `[Book Mailing List] ${bookName || "Subscriber"} — Original Children's Book`
    : `[Robot Showcase Request] ${schoolName || "Local School"} — FTC 772`;

  const bodyText = isBooks
    ? [
        "FTC 772 Original Children's Book Mailing List Signup",
        "--------------------------------------------------",
        `Name: ${bookName}`,
        `Email: ${bookEmail}`,
        `School / Team / Organization: ${bookOrg || "N/A"}`,
        `Preferred Edition: ${bookLanguage}`,
        `Notes / Requested Copies: ${bookNotes || "None"}`,
      ].join("\n")
    : [
        "FTC 772 Local School Robot Showcase Request",
        "-------------------------------------------",
        `School / Event Name: ${schoolName}`,
        `Coordinator Name: ${contactName}`,
        `Contact Email: ${contactEmail}`,
        `Grade Level / Audience: ${gradeLevel}`,
        `Format: ${visitFormat}`,
        `Preferred Dates & Notes: ${showcaseNotes || "Flexible"}`,
      ].join("\n");

  const mailtoHref = `mailto:contact@ftc772.org?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyText)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      const storageKey = isBooks ? "ftc772_book_mailing_list" : "ftc772_showcase_requests";
      const existing = JSON.parse(localStorage.getItem(storageKey) || "[]");
      existing.push({
        submittedAt: new Date().toISOString(),
        summary: isBooks
          ? { bookName, bookEmail, bookOrg, bookLanguage }
          : { schoolName, contactName, contactEmail, gradeLevel, visitFormat },
      });
      localStorage.setItem(storageKey, JSON.stringify(existing.slice(-10)));
    } catch {
      // Ignore storage failures in restricted contexts
    }
    window.location.href = mailtoHref;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`To: contact@ftc772.org\nSubject: ${subject}\n\n${bodyText}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="outreach-modal-title"
    >
      <div
        className="glass-panel-strong relative w-full max-w-lg rounded-[30px] p-6 sm:p-8 text-left text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="glass-pill absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white/75 hover:text-white transition-colors"
        >
          ✕
        </button>

        <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.25em] text-[#FFBA24]">
          {isBooks ? "Original Children's Book" : "Local Schools · South Carolina"}
        </div>
        <h3 id="outreach-modal-title" className="text-2xl sm:text-3xl font-bold text-white">
          {isBooks ? "Join the Book Mailing List" : "Sign Up for a Robot Showcase"}
        </h3>
        <p className="mt-2 text-sm text-white/70">
          {isBooks
            ? 'Get notified about new prints, translations, and free STEM classroom bundles of "How to Build a Car!" and "Wie man ein Auto baut!".'
            : "Invite FTC 772 Golden Dragons to demonstrate our competition robot at your school or schedule a visit to our GSSM robotics lab."}
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isBooks ? (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={bookName}
                      onChange={(e) => setBookName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#FFBA24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={bookEmail}
                      onChange={(e) => setBookEmail(e.target.value)}
                      placeholder="you@school.org"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#FFBA24] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                      School / Team / Org
                    </label>
                    <input
                      type="text"
                      value={bookOrg}
                      onChange={(e) => setBookOrg(e.target.value)}
                      placeholder="Optional"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#FFBA24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                      Preferred Edition
                    </label>
                    <select
                      value={bookLanguage}
                      onChange={(e) => setBookLanguage(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white focus:border-[#FFBA24] focus:outline-none"
                    >
                      <option>Both Editions (English &amp; German)</option>
                      <option>English — How to Build a Car!</option>
                      <option>German — Wie man ein Auto baut!</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                    Classroom Needs or Notes
                  </label>
                  <textarea
                    rows={2}
                    value={bookNotes}
                    onChange={(e) => setBookNotes(e.target.value)}
                    placeholder="Interested in classroom copies, read-aloud PDFs, or translations..."
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#FFBA24] focus:outline-none"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                      School / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="e.g. Delmae Elementary"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#FFBA24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                      Contact Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Teacher or coordinator"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#FFBA24] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="teacher@district.edu"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#FFBA24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                      Grade Level / Event
                    </label>
                    <select
                      value={gradeLevel}
                      onChange={(e) => setGradeLevel(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white focus:border-[#FFBA24] focus:outline-none"
                    >
                      <option>Elementary School</option>
                      <option>Middle School</option>
                      <option>High School</option>
                      <option>Community STEM Event</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                    Showcase Format
                  </label>
                  <select
                    value={visitFormat}
                    onChange={(e) => setVisitFormat(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white focus:border-[#FFBA24] focus:outline-none"
                  >
                    <option>FTC 772 visits our school</option>
                    <option>Students visit GSSM robotics lab</option>
                    <option>Either option works</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                    Preferred Dates &amp; Student Count
                  </label>
                  <textarea
                    rows={2}
                    value={showcaseNotes}
                    onChange={(e) => setShowcaseNotes(e.target.value)}
                    placeholder="Share preferred months, assembly size, or STEM Night details..."
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#FFBA24] focus:outline-none"
                  />
                </div>
              </>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="glass-pill rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white/70 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#FFBA24] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-black shadow-lg hover:bg-[#FFD876] transition-all"
              >
                {isBooks ? "Join Mailing List →" : "Request Showcase →"}
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-[#FFBA24]/30 bg-[#FFBA24]/10 p-4 text-sm text-white/90">
              Your {isBooks ? "mailing list signup" : "showcase request"} is ready for{" "}
              <span className="font-semibold text-[#FFBA24]">contact@ftc772.org</span>. Your email app should open with these details pre-filled—or use the buttons below.
            </div>
            <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/60 p-3.5 text-xs text-white/75 font-mono">
              {bodyText}
            </pre>
            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="glass-pill rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#FFBA24]/50 transition-colors"
              >
                {copied ? "Copied ✓" : "Copy Details"}
              </button>
              <a
                href={mailtoHref}
                className="rounded-full bg-[#FFBA24] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-black shadow-lg hover:bg-[#FFD876] transition-all"
              >
                Open Email Draft →
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
