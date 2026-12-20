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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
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

  const inputClass =
    "w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 font-sans text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#FFBA24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]";
  const selectClass =
    "w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 font-sans text-sm text-white transition-colors focus:border-[#FFBA24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]";
  const labelClass =
    "mb-1.5 block font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.12em] text-white/75";

  return (
    <div
      className="fixed inset-0 z-[10050] flex items-start sm:items-center justify-center overflow-y-auto bg-black/80 px-3 py-6 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="outreach-modal-title"
    >
      <div
        className="glass-panel-strong relative my-auto w-full max-w-lg max-h-[calc(100svh-3rem)] overflow-y-auto rounded-[30px] p-5 sm:p-8 text-left text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sm font-bold text-white/80 hover:border-[#FFBA24]/50 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
        >
          ✕
        </button>

        <div className="mb-2 pr-10 font-sans text-[11px] font-semibold [font-variant-caps:all-small-caps] tracking-[0.2em] text-[#FFBA24]">
          {isBooks ? "Original Children's Book" : "Local Schools · South Carolina"}
        </div>
        <h3
          id="outreach-modal-title"
          className="pr-10 font-display lowercase text-xl sm:text-3xl tracking-[0.04em] leading-[1.15] text-white"
        >
          {isBooks ? "Join the Book Mailing List" : "Sign Up for a Robot Showcase"}
        </h3>
        <p className="mt-2.5 font-sans text-sm text-white/75 leading-relaxed">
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
                    <label htmlFor="book-name" className={labelClass}>
                      Name *
                    </label>
                    <input
                      id="book-name"
                      type="text"
                      required
                      value={bookName}
                      onChange={(e) => setBookName(e.target.value)}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="book-email" className={labelClass}>
                      Email *
                    </label>
                    <input
                      id="book-email"
                      type="email"
                      required
                      value={bookEmail}
                      onChange={(e) => setBookEmail(e.target.value)}
                      placeholder="you@school.org"
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="book-org" className={labelClass}>
                      School / Team / Org
                    </label>
                    <input
                      id="book-org"
                      type="text"
                      value={bookOrg}
                      onChange={(e) => setBookOrg(e.target.value)}
                      placeholder="Optional"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="book-lang" className={labelClass}>
                      Preferred Edition
                    </label>
                    <select
                      id="book-lang"
                      value={bookLanguage}
                      onChange={(e) => setBookLanguage(e.target.value)}
                      className={selectClass}
                    >
                      <option>Both Editions (English &amp; German)</option>
                      <option>English — How to Build a Car!</option>
                      <option>German — Wie man ein Auto baut!</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="book-notes" className={labelClass}>
                    Classroom Needs or Notes
                  </label>
                  <textarea
                    id="book-notes"
                    rows={2}
                    value={bookNotes}
                    onChange={(e) => setBookNotes(e.target.value)}
                    placeholder="Interested in classroom copies, read-aloud PDFs, or translations..."
                    className={inputClass}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="showcase-school" className={labelClass}>
                      School / Organization *
                    </label>
                    <input
                      id="showcase-school"
                      type="text"
                      required
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="e.g. Delmae Elementary"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="showcase-contact" className={labelClass}>
                      Contact Name *
                    </label>
                    <input
                      id="showcase-contact"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Teacher or coordinator"
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="showcase-email" className={labelClass}>
                      Email *
                    </label>
                    <input
                      id="showcase-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="teacher@district.edu"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="showcase-grade" className={labelClass}>
                      Grade Level / Event
                    </label>
                    <select
                      id="showcase-grade"
                      value={gradeLevel}
                      onChange={(e) => setGradeLevel(e.target.value)}
                      className={selectClass}
                    >
                      <option>Elementary School</option>
                      <option>Middle School</option>
                      <option>High School</option>
                      <option>Community STEM Event</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="showcase-format" className={labelClass}>
                    Showcase Format
                  </label>
                  <select
                    id="showcase-format"
                    value={visitFormat}
                    onChange={(e) => setVisitFormat(e.target.value)}
                    className={selectClass}
                  >
                    <option>FTC 772 visits our school</option>
                    <option>Students visit GSSM robotics lab</option>
                    <option>Either option works</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="showcase-notes" className={labelClass}>
                    Preferred Dates &amp; Student Count
                  </label>
                  <textarea
                    id="showcase-notes"
                    rows={2}
                    value={showcaseNotes}
                    onChange={(e) => setShowcaseNotes(e.target.value)}
                    placeholder="Share preferred months, assembly size, or STEM Night details..."
                    className={inputClass}
                  />
                </div>
              </>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2.5 sm:gap-3 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em] text-white/80 whitespace-nowrap hover:border-[#FFBA24]/50 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#FFBA24] px-5 sm:px-6 py-2.5 font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em] text-black whitespace-nowrap shadow-[0_8px_22px_rgba(190,120,0,0.34)] hover:bg-[#FFD876] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
              >
                {isBooks ? "Join Mailing List →" : "Request Showcase →"}
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-[#FFBA24]/30 bg-[#FFBA24]/10 p-4 font-sans text-sm text-white/90 leading-relaxed">
              Your {isBooks ? "mailing list signup" : "showcase request"} is ready for{" "}
              <span className="font-semibold text-[#FFBA24]">contact@ftc772.org</span>. Your email app should open with these details pre-filled—or use the buttons below.
            </div>
            <pre className="font-num max-h-40 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/60 p-3.5 text-xs leading-relaxed text-white/80">
              {bodyText}
            </pre>
            <div className="flex flex-wrap items-center justify-end gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em] text-white whitespace-nowrap hover:border-[#FFBA24]/50 hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
              >
                {copied ? "Copied ✓" : "Copy Details"}
              </button>
              <a
                href={mailtoHref}
                className="rounded-full bg-[#FFBA24] px-5 sm:px-6 py-2.5 font-sans text-xs font-semibold [font-variant-caps:all-small-caps] tracking-[0.14em] text-black whitespace-nowrap shadow-[0_8px_22px_rgba(190,120,0,0.34)] hover:bg-[#FFD876] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBA24]"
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
