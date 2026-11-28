"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useExperience } from "@/store/ExperienceContext";
import { Reason, ReasonCategory } from "@/types";
import {
  EXTRA_HEART_NOTE,
  REASON_CATEGORIES,
  REASONS_INTRO_LETTER,
} from "@/data/reasons";
import { EditorialQuoteBox } from "@/components/ui/Ornaments";
import { X } from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1] as const;

export const ReasonsArchive: React.FC = () => {
  const {
    state,
    reasons,
    markReasonDiscovered,
    markReasonsIntroOpened,
    triggerEasterEgg,
  } = useExperience();

  const [showIntroLetter, setShowIntroLetter] = useState<boolean>(
    !state.hasOpenedReasonsIntro
  );
  const [introSealed, setIntroSealed] = useState<boolean>(
    !state.hasOpenedReasonsIntro
  );
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | "discovered" | ReasonCategory
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReason, setSelectedReason] = useState<Reason | null>(null);
  const [showHeartNote, setShowHeartNote] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSearch = (val: string) => {
    setSearchQuery(val);
    const upper = val.trim().toUpperCase();
    if (upper === "BORAHAE" || upper === "LUMOS") {
      triggerEasterEgg("E08");
    }
  };

  const handleOpenReason = (reason: Reason) => {
    setSelectedReason(reason);
    markReasonDiscovered(reason.id);
    if (reason.id === 100) {
      triggerEasterEgg("E18");
    }
  };

  const handleSurpriseMe = () => {
    const pool =
      reasons.filter((r) => !state.discoveredReasonIds.includes(r.id)).length > 0
        ? reasons.filter((r) => !state.discoveredReasonIds.includes(r.id))
        : reasons;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) handleOpenReason(pick);
  };

  const handleNavigateReason = (dir: -1 | 1) => {
    if (!selectedReason) return;
    const nextId =
      selectedReason.id + dir < 1
        ? 100
        : selectedReason.id + dir > 100
        ? 1
        : selectedReason.id + dir;
    const target = reasons.find((r) => r.id === nextId);
    if (target) handleOpenReason(target);
  };

  const filteredReasons = useMemo(() => {
    return reasons.filter((r) => {
      if (
        selectedCategory === "discovered" &&
        !state.discoveredReasonIds.includes(r.id)
      ) {
        return false;
      }
      if (
        selectedCategory !== "all" &&
        selectedCategory !== "discovered" &&
        r.category !== selectedCategory
      ) {
        return false;
      }
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchId =
          String(r.id) === q ||
          String(r.id).padStart(2, "0") === q ||
          `#${r.id}` === q;
        const matchText =
          r.title.toLowerCase().includes(q) ||
          r.message.toLowerCase().includes(q);
        return matchId || matchText;
      }
      return true;
    });
  }, [reasons, selectedCategory, searchQuery, state.discoveredReasonIds]);

  const activeCategoryMeta = REASON_CATEGORIES.find(
    (c) => c.id === selectedCategory
  );

  const getCategoryLabel = (cat: ReasonCategory) =>
    REASON_CATEGORIES.find((c) => c.id === cat)?.label || cat;

  const renderMessageParagraphs = (text: string) => {
    return text.split("\n\n").map((para, idx) => {
      const hasPlaceholder = para.includes("[ADD A SPECIFIC");
      return (
        <p
          key={idx}
          className={
            hasPlaceholder
              ? "text-[#E8D8B9]/80 italic border-l border-[#C8A96A]/40 pl-3"
              : ""
          }
        >
          {para}
        </p>
      );
    });
  };

  return (
    <div className="relative min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <AnimatePresence mode="wait">
        {showIntroLetter ? (
          /* ════════════════════════════════════════════════════════════════
             OPENING INTRODUCTORY LETTER — Hand-discovered parchment letter
             ════════════════════════════════════════════════════════════════ */
          <motion.div
            key="reasons-intro-letter"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
            transition={{ duration: 0.55, ease: easeOut }}
            className="max-w-2xl mx-auto py-6"
          >
            {introSealed ? (
              <div className="text-center space-y-8 py-10">
                <p className="text-[11px] font-cinzel tracking-[0.32em] uppercase text-[#C8A96A]">
                  The 100 Little Reasons
                </p>
                <h1 className="text-3xl sm:text-5xl font-light font-cinzel text-[#F4EFE6] tracking-[0.1em]">
                  One Hundred Little Reasons
                </h1>
                <p className="text-base sm:text-lg font-garamond italic text-[#9BA1B4] max-w-lg mx-auto">
                  &ldquo;{REASONS_INTRO_LETTER.centralQuote}&rdquo;
                </p>

                {/* Sealed Parchment Envelope */}
                <div
                  onClick={() => {
                    setIntroSealed(false);
                    markReasonsIntroOpened();
                  }}
                  className="relative max-w-md mx-auto aspect-[1.55/1] cursor-pointer select-none group"
                  style={{
                    background:
                      "radial-gradient(ellipse at 35% 30%, #ead8b1 0%, #d4ba85 55%, #b5975f 100%)",
                    boxShadow:
                      "inset 0 0 50px rgba(92, 62, 24, 0.35), 0 24px 60px rgba(0, 0, 0, 0.7)",
                  }}
                >
                  {/* Paper fiber overlay */}
                  <div
                    className="absolute inset-0 opacity-[0.07] pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='256' height='256' filter='url(%23n)'/%3E%3C/svg%3E")`,
                      backgroundSize: "160px 160px",
                    }}
                  />
                  <div className="relative z-10 h-full p-8 flex flex-col items-center justify-between text-[#2b2012]">
                    <span className="text-[10px] font-cinzel tracking-[0.26em] uppercase text-[#4a3518]/75">
                      For Kanak Tiwari
                    </span>

                    <div className="flex flex-col items-center space-y-3">
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                        style={{
                          background:
                            "radial-gradient(circle at 35% 30%, #b82525 0%, #7d1212 65%, #470606 100%)",
                          boxShadow:
                            "0 6px 16px rgba(0,0,0,0.45), inset 0 2px 4px rgba(255,180,180,0.25)",
                        }}
                      >
                        <span className="font-cinzel font-bold text-xl text-[#e8c69e]">
                          K
                        </span>
                      </div>
                      <p className="font-garamond italic text-lg text-[#2b2012]">
                        An Introductory Letter
                      </p>
                    </div>

                    <span className="text-[10px] font-cinzel tracking-[0.25em] uppercase text-[#4a3518]/80 group-hover:text-[#2b2012] transition-colors">
                      Tap seal to unfold letter
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55, ease: easeOut }}
                className="relative p-8 sm:p-12 border border-[#E8D8B9]/25 text-[#F4EFE6]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(28, 23, 30, 0.92) 0%, rgba(16, 13, 29, 0.96) 100%)",
                  boxShadow: "0 24px 70px rgba(0,0,0,0.65)",
                }}
              >
                {/* Delicate corner ticks */}
                <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#C8A96A]/50" />
                <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#C8A96A]/50" />
                <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[#C8A96A]/50" />
                <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#C8A96A]/50" />

                <div className="text-center border-b border-white/10 pb-6 mb-8">
                  <p className="text-[10px] font-cinzel tracking-[0.3em] uppercase text-[#C8A96A] mb-2">
                    A Personal Preface
                  </p>
                  <h2 className="text-2xl sm:text-4xl font-garamond font-light text-[#E8D8B9]">
                    {REASONS_INTRO_LETTER.title}
                  </h2>
                  <p className="mt-2 text-sm font-garamond italic text-[#9BA1B4]">
                    {REASONS_INTRO_LETTER.subtitle}
                  </p>
                </div>

                <div className="space-y-4 font-garamond text-lg sm:text-xl leading-relaxed text-[#F4EFE6]/95">
                  {REASONS_INTRO_LETTER.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <p className="font-caveat text-2xl text-[#E8D8B9] whitespace-pre-line">
                    {REASONS_INTRO_LETTER.signature}
                  </p>
                  <button
                    onClick={() => {
                      markReasonsIntroOpened();
                      setShowIntroLetter(false);
                    }}
                    className="px-7 py-3 border border-[#C8A96A] bg-[#C8A96A]/15 text-[#E8D8B9] font-cinzel text-xs tracking-[0.22em] uppercase hover:bg-[#C8A96A] hover:text-[#0B0D17] transition-all"
                  >
                    Enter the Archive &rarr;
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        ) : (
          /* ════════════════════════════════════════════════════════════════
             MAIN ARCHIVE — 100 Enchanted Handwritten Notes
             ════════════════════════════════════════════════════════════════ */
          <motion.div
            key="reasons-archive-main"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: easeOut }}
          >
            {/* Header */}
            <div className="text-center mb-10">
              <p className="text-[11px] font-cinzel tracking-[0.32em] uppercase text-[#C8A96A] mb-2">
                The 100 Little Reasons
              </p>
              <h1 className="text-3xl sm:text-5xl font-light font-cinzel text-[#F4EFE6] tracking-[0.1em]">
                ONE HUNDRED LITTLE REASONS
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#9BA1B4] font-garamond italic max-w-2xl mx-auto">
                &ldquo;Because if I tried to explain everything I adore about you, even a hundred wouldn&rsquo;t be enough.&rdquo;
              </p>

              <EditorialQuoteBox
                quote={REASONS_INTRO_LETTER.centralQuote}
                attribution={`${state.discoveredReasonIds.length} of 100 little reasons discovered`}
              />

              {/* Subtle Action Bar (Discovery, Not Completion) */}
              <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                <button
                  onClick={handleSurpriseMe}
                  className="px-5 py-2 border border-[#C8A96A]/60 bg-[#C8A96A]/10 text-[#E8D8B9] font-cinzel text-[11px] tracking-[0.2em] uppercase hover:bg-[#C8A96A] hover:text-[#0B0D17] transition-all"
                >
                  Surprise Me
                </button>
                <button
                  onClick={() => setShowHeartNote(true)}
                  className="px-5 py-2 border border-[#9A78D5]/45 bg-[#9A78D5]/10 text-[#D9C7F2] font-cinzel text-[11px] tracking-[0.18em] uppercase hover:border-[#D9C7F2] transition-all"
                >
                  A Note From the Heart
                </button>
                <button
                  onClick={() => {
                    setIntroSealed(false);
                    setShowIntroLetter(true);
                  }}
                  className="px-5 py-2 border border-white/15 text-[#9BA1B4] font-cinzel text-[11px] tracking-[0.18em] uppercase hover:text-[#F4EFE6] hover:border-white/35 transition-all"
                >
                  Read Intro Letter
                </button>
              </div>
            </div>

            {/* Search & Category Navigation */}
            <div className="mb-10 space-y-5">
              <div className="max-w-md mx-auto">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search a note, keyword, or #01–100..."
                  className="w-full px-4 py-2.5 bg-[#0E1120]/80 border border-white/15 text-sm font-garamond text-[#F4EFE6] placeholder-[#9BA1B4]/60 focus:outline-none focus:border-[#C8A96A] transition-colors text-center"
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 border-y border-white/10 py-4">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`px-3.5 py-1.5 text-[10px] font-cinzel tracking-[0.18em] uppercase transition-colors border ${
                    selectedCategory === "all"
                      ? "border-[#C8A96A] bg-[#C8A96A]/15 text-[#E8D8B9]"
                      : "border-transparent text-[#9BA1B4] hover:text-[#F4EFE6]"
                  }`}
                >
                  All 100
                </button>
                {REASON_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-1.5 text-[10px] font-cinzel tracking-[0.16em] uppercase transition-colors border ${
                      selectedCategory === cat.id
                        ? "border-[#C8A96A] bg-[#C8A96A]/15 text-[#E8D8B9]"
                        : "border-transparent text-[#9BA1B4] hover:text-[#F4EFE6]"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
                <button
                  onClick={() => setSelectedCategory("discovered")}
                  className={`px-3.5 py-1.5 text-[10px] font-cinzel tracking-[0.16em] uppercase transition-colors border ${
                    selectedCategory === "discovered"
                      ? "border-[#9A78D5] bg-[#9A78D5]/15 text-[#D9C7F2]"
                      : "border-transparent text-[#9BA1B4]/80 hover:text-[#F4EFE6]"
                  }`}
                >
                  Opened ({state.discoveredReasonIds.length})
                </button>
              </div>

              {activeCategoryMeta && (
                <div className="text-center max-w-xl mx-auto">
                  <p className="text-[10px] font-cinzel tracking-[0.25em] uppercase text-[#C8A96A]">
                    Notes {activeCategoryMeta.range}
                  </p>
                  <p className="mt-1 text-sm font-garamond italic text-[#9BA1B4]">
                    {activeCategoryMeta.description}
                  </p>
                </div>
              )}
            </div>

            {/* 100 Handwritten Paper Notes Grid with editorial visual variation */}
            {filteredReasons.length === 0 ? (
              <div className="text-center py-16 border border-white/10 bg-[#0E1120]/50">
                <p className="font-garamond italic text-lg text-[#9BA1B4]">
                  No notes match that search yet.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredReasons.map((reason) => {
                  const isOpened = state.discoveredReasonIds.includes(reason.id);
                  const isFirst = reason.id === 1;
                  const isFinale = reason.isFinale;
                  const variant = reason.variantStyle || "parchment";

                  const surfaceClass = isFinale
                    ? "border-[#C8A96A]/70 bg-gradient-to-b from-[#2A2018]/90 via-[#191326]/95 to-[#100D1D]/95 sm:col-span-2 lg:col-span-2"
                    : variant === "ivory"
                    ? "border-[#F4EFE6]/20 bg-[#181B2C]/85"
                    : variant === "wax-sealed"
                    ? "border-[#C8A96A]/30 bg-[#15182B]/90"
                    : variant === "annotated"
                    ? "border-[#9A78D5]/25 bg-[#141328]/85"
                    : "border-white/12 bg-[#111424]/85";

                  return (
                    <button
                      type="button"
                      key={reason.id}
                      onClick={() => handleOpenReason(reason)}
                      className={`relative text-left p-5 border transition-all duration-300 group flex flex-col justify-between min-h-[156px] hover:-translate-y-0.5 hover:border-[#C8A96A]/75 cursor-pointer ${surfaceClass}`}
                    >
                      {/* Subtle corner tick variations */}
                      <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 border-t border-l border-[#C8A96A]/35 group-hover:border-[#C8A96A]" />
                      <span className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 border-b border-r border-[#C8A96A]/35 group-hover:border-[#C8A96A]" />

                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-cinzel tracking-[0.22em] text-[#C8A96A]">
                            {String(reason.id).padStart(2, "0")} / 100
                          </span>

                          {isFinale ? (
                            <span className="text-[9px] font-cinzel tracking-[0.2em] uppercase text-[#E8D8B9]">
                              The Finale Note
                            </span>
                          ) : isFirst ? (
                            <span className="text-[9px] font-cinzel tracking-[0.18em] uppercase text-[#D9C7F2]">
                              First Note
                            </span>
                          ) : variant === "wax-sealed" && !isOpened ? (
                            <span
                              className="w-2.5 h-2.5 rounded-full bg-[#8e1b1b] border border-[#d47a7a]/40"
                              title="Sealed note"
                            />
                          ) : (
                            <span
                              className={`text-[9px] font-cinzel tracking-[0.18em] uppercase ${
                                isOpened ? "text-[#9BA1B4]/75" : "text-[#C8A96A]/65"
                              }`}
                            >
                              {isOpened ? "Read" : "Unopened"}
                            </span>
                          )}
                        </div>

                        <h3 className="font-garamond text-lg sm:text-xl text-[#F4EFE6] group-hover:text-[#E8D8B9] transition-colors leading-snug">
                          {reason.title}
                        </h3>

                        {reason.handwrittenNote && (
                          <p className="mt-2 font-caveat text-sm text-[#DCAFCB]/85">
                            {reason.handwrittenNote}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/8 flex items-center justify-between text-[9px] font-cinzel tracking-[0.18em] uppercase text-[#9BA1B4]">
                        <span className="truncate max-w-[75%]">
                          {getCategoryLabel(reason.category)}
                        </span>
                        <span className="text-[#C8A96A] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                          Open &rarr;
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Hidden Handwritten Message tucked in archive margin */}
            <div className="mt-16 pt-8 border-t border-white/10 text-center space-y-2">
              <p className="font-caveat text-2xl text-[#E8D8B9]/85">
                &ldquo;Some things are too little to explain, but too important not to notice.&rdquo;
              </p>
              <p className="text-[10px] font-cinzel tracking-[0.25em] uppercase text-[#9BA1B4]/60">
                Private Archive &middot; Kanakverse
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ════════════════════════════════════════════════════════════════
          NOTE UNFOLD MODAL — Portaled to document.body so fixed positioning
          always centers in viewport regardless of scroll or parent transforms
          ════════════════════════════════════════════════════════════════ */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selectedReason && (
              <motion.div
                key="reason-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedReason(null)}
                className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
              >
                <motion.div
                  key={selectedReason.id}
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.4, ease: easeOut }}
                  onClick={(e) => e.stopPropagation()}
                  className={`relative w-full max-w-2xl max-h-[88vh] overflow-y-auto p-7 sm:p-11 border text-[#F4EFE6] ${
                    selectedReason.isFinale
                      ? "border-[#C8A96A]/75"
                      : "border-[#E8D8B9]/30"
                  }`}
                  style={{
                    background: selectedReason.isFinale
                      ? "radial-gradient(ellipse at 50% 0%, rgba(200, 169, 106, 0.16) 0%, rgba(24, 18, 34, 0.97) 55%, rgba(12, 10, 22, 0.99) 100%)"
                      : "linear-gradient(180deg, rgba(26, 22, 36, 0.97) 0%, rgba(14, 12, 24, 0.99) 100%)",
                    boxShadow: selectedReason.isFinale
                      ? "0 0 80px rgba(200, 169, 106, 0.18), 0 30px 80px rgba(0,0,0,0.8)"
                      : "0 30px 80px rgba(0,0,0,0.75)",
                  }}
                >
                  {/* Delicate paper corner ticks */}
                  <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#C8A96A]/55" />
                  <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#C8A96A]/55" />
                  <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[#C8A96A]/55" />
                  <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#C8A96A]/55" />

                  <button
                    type="button"
                    onClick={() => setSelectedReason(null)}
                    aria-label="Close letter"
                    className="absolute top-5 right-5 p-1.5 text-[#9BA1B4] hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="border-b border-white/10 pb-5 mb-6 pr-8">
                    <p className="text-[10px] font-cinzel tracking-[0.28em] uppercase text-[#C8A96A]">
                      Reason {String(selectedReason.id).padStart(2, "0")} of 100 &middot;{" "}
                      {getCategoryLabel(selectedReason.category)}
                    </p>
                    <h2 className="mt-2 text-2xl sm:text-4xl font-garamond font-light text-[#E8D8B9]">
                      {selectedReason.title}
                    </h2>
                  </div>

                  <div className="space-y-4 font-garamond text-lg sm:text-xl leading-relaxed text-[#F4EFE6]/95">
                    {renderMessageParagraphs(selectedReason.message)}
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      {selectedReason.handwrittenNote && (
                        <p className="font-caveat text-xl text-[#DCAFCB]">
                          {selectedReason.handwrittenNote}
                        </p>
                      )}
                    </div>
                    <p className="font-caveat text-2xl text-[#E8D8B9] text-right">
                      &mdash; Zaid
                    </p>
                  </div>

                  {/* Navigation Controls */}
                  <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleNavigateReason(-1)}
                      className="px-4 py-2 border border-white/15 text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4] hover:text-white hover:border-[#C8A96A] transition-colors"
                    >
                      &larr; Previous
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleSurpriseMe}
                        className="px-4 py-2 border border-[#C8A96A]/45 text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#E8D8B9] hover:bg-[#C8A96A] hover:text-[#0B0D17] transition-colors"
                      >
                        Surprise Me
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedReason(null)}
                        className="px-4 py-2 border border-white/15 text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4] hover:text-white transition-colors"
                      >
                        Back to Collection
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleNavigateReason(1)}
                      className="px-4 py-2 border border-white/15 text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4] hover:text-white hover:border-[#C8A96A] transition-colors"
                    >
                      Next &rarr;
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* ════════════════════════════════════════════════════════════════
          EXTRA LETTER MODAL — Outside the 1–100 numbering
          ════════════════════════════════════════════════════════════════ */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {showHeartNote && (
              <motion.div
                key="heart-note-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setShowHeartNote(false)}
                className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.4, ease: easeOut }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto p-8 sm:p-12 border border-[#9A78D5]/45 text-[#F4EFE6]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(28, 22, 44, 0.97) 0%, rgba(14, 11, 26, 0.99) 100%)",
                    boxShadow: "0 30px 80px rgba(0,0,0,0.8)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setShowHeartNote(false)}
                    aria-label="Close letter"
                    className="absolute top-5 right-5 p-1.5 text-[#9BA1B4] hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="border-b border-white/10 pb-5 mb-6 pr-8 text-center">
                    <p className="text-[10px] font-cinzel tracking-[0.28em] uppercase text-[#D9C7F2]">
                      {EXTRA_HEART_NOTE.subtitle}
                    </p>
                    <h2 className="mt-2 text-2xl sm:text-3xl font-garamond font-light text-[#E8D8B9]">
                      {EXTRA_HEART_NOTE.title}
                    </h2>
                  </div>

                  <div className="space-y-4 font-garamond text-lg sm:text-xl leading-relaxed text-[#F4EFE6]/95">
                    {EXTRA_HEART_NOTE.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className={
                          p.includes("[ADD A SPECIFIC")
                            ? "text-[#E8D8B9]/80 italic border-l border-[#C8A96A]/40 pl-3"
                            : ""
                        }
                      >
                        {p}
                      </p>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                    <p className="font-caveat text-2xl text-[#E8D8B9] whitespace-pre-line">
                      {EXTRA_HEART_NOTE.signature}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowHeartNote(false)}
                      className="px-5 py-2 border border-white/15 text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4] hover:text-white transition-colors"
                    >
                      Return to Archive
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
