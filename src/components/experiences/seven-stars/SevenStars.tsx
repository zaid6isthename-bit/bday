"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useExperience } from "@/store/ExperienceContext";
import { X } from "lucide-react";
import { EditorialSectionHeader } from "@/components/ui/Ornaments";

export const SevenStars: React.FC = () => {
  const { letters, state, visitStar, triggerEasterEgg } = useExperience();
  const [selectedStarId, setSelectedStarId] = useState<string | null>(null);
  const [showAlbum, setShowAlbum] = useState(false);

  const stars = [
    {
      id: "bts-rm",
      numeral: "I",
      member: "RM",
      fullName: "Kim Namjoon",
      title: "The Library of Thoughts",
      theme: "Intelligence & Deep Conversations",
    },
    {
      id: "bts-jin",
      numeral: "II",
      member: "Jin",
      fullName: "Kim Seokjin",
      title: "The Room of Laughter",
      theme: "Humour & Infectious Smiles",
    },
    {
      id: "bts-suga",
      numeral: "III",
      member: "SUGA",
      fullName: "Min Yoongi",
      title: "The Quiet Strength",
      theme: "Resilience & Calm Anchor",
    },
    {
      id: "bts-jhope",
      numeral: "IV",
      member: "j-hope",
      fullName: "Jung Hoseok",
      title: "The Sunshine Garden",
      theme: "Radiance & Pure Hope",
    },
    {
      id: "bts-jimin",
      numeral: "V",
      member: "Jimin",
      fullName: "Park Jimin",
      title: "The Softest Corner",
      theme: "Tenderness & Genuine Care",
    },
    {
      id: "bts-v",
      numeral: "VI",
      member: "V",
      fullName: "Kim Taehyung",
      title: "The Unusual Universe",
      theme: "Individuality & Artistry",
    },
    {
      id: "bts-jungkook",
      numeral: "VII",
      member: "Jung Kook",
      fullName: "Jeon Jung Kook",
      title: "The Dreamer's Orbit",
      theme: "Ambition & Golden Horizon",
    },
  ];

  const albumTracks = [
    { title: "01. The Day You Became My Favourite Person", duration: "3:42" },
    { title: "02. Your Laugh, My Favourite Melody", duration: "4:01" },
    { title: "03. The Way Your Mind Works", duration: "3:18" },
    { title: "04. Sunshine in Lavender Rain", duration: "3:55" },
    { title: "05. A Little More Magic", duration: "4:12" },
    { title: "06. The Universe Looks Different With You", duration: "4:30" },
    { title: "07. A Thousand More Chapters", duration: "∞" },
  ];

  const handleStarClick = (starId: string) => {
    setSelectedStarId(starId);
    visitStar(starId);
  };

  const selectedLetter = letters.find((l) => l.id === selectedStarId);

  return (
    <div className="relative min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <p className="text-[11px] font-cinzel tracking-[0.3em] uppercase text-[#9A78D5] mb-2">
          The BTS Universe &mdash; Seven Stars
        </p>
        <h1 className="text-3xl sm:text-5xl font-light font-cinzel text-[#F4EFE6] tracking-[0.12em]">
          THE SEVEN STARS
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#9BA1B4] font-garamond italic max-w-lg mx-auto">
          &ldquo;Seven stars in this cosmic sky, each reflecting one reason why you are adored.&rdquo;
        </p>

        <div className="mt-5 text-[11px] font-cinzel tracking-[0.22em] uppercase text-[#D9C7F2]">
          Constellation Progress: {state.visitedStarIds.length} / 7 Stars Lit
        </div>
      </div>

      <EditorialSectionHeader title="Seven Celestial Letters" accent="lavender" />

      {/* Seven Stars Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stars.map((star) => {
          const isVisited = state.visitedStarIds.includes(star.id);

          return (
            <div
              key={star.id}
              onClick={() => handleStarClick(star.id)}
              className={`editorial-card editorial-card-hover p-6 cursor-pointer flex flex-col justify-between ${
                isVisited ? "border-[#9A78D5]/60" : ""
              }`}
            >
              <div>
                <div className="flex justify-between items-center mb-5">
                  <span className="font-cinzel text-lg text-[#D9C7F2]">{star.numeral}</span>
                  <span className="text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4]">
                    {isVisited ? "Read" : "Unopened"}
                  </span>
                </div>

                <p className="text-[10px] font-cinzel tracking-[0.2em] text-[#9A78D5] uppercase">
                  {star.member} &middot; {star.fullName}
                </p>
                <h3 className="text-base font-cinzel text-[#F4EFE6] mt-1">
                  {star.title}
                </h3>
                <p className="text-xs text-[#9BA1B4] font-garamond italic mt-2">
                  {star.theme}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#D9C7F2]">
                <span>{isVisited ? "Revisit Letter" : "Open Letter"}</span>
                <span>&rarr;</span>
              </div>
            </div>
          );
        })}

        {/* 8th Card: Love Yourself: Kanak */}
        <div
          onClick={() => {
            setShowAlbum(true);
            triggerEasterEgg("E12");
          }}
          className="editorial-card editorial-card-hover p-6 cursor-pointer border-[#DCAFCB]/40 flex flex-col justify-between"
        >
          <div>
            <div className="flex justify-between items-center mb-5">
              <span className="font-cinzel text-lg text-[#DCAFCB]">∞</span>
              <span className="text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#DCAFCB]">
                Album Suite
              </span>
            </div>
            <h3 className="text-base font-cinzel text-[#F4EFE6]">
              LOVE YOURSELF: KANAK
            </h3>
            <p className="text-xs text-[#9BA1B4] font-garamond italic mt-2">
              The Seven Chapters Tracklist. A curated sequence written for your light.
            </p>
          </div>

          <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#DCAFCB]">
            <span>View Tracklist</span>
            <span>&rarr;</span>
          </div>
        </div>
      </div>

      {/* Selected Star Letter Modal */}
      <AnimatePresence>
        {selectedLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto editorial-card p-8 sm:p-10 border border-[#9A78D5]/50 shadow-2xl"
            >
              <button
                onClick={() => setSelectedStarId(null)}
                className="absolute top-5 right-5 p-2 text-[#9BA1B4] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center pb-6 border-b border-white/10">
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#9A78D5] font-cinzel">
                  BTS Celestial Transmission
                </span>
                <h2 className="text-2xl sm:text-3xl font-cinzel text-[#F4EFE6] mt-2">
                  {selectedLetter.title}
                </h2>
                <p className="text-xs text-[#9BA1B4] font-garamond italic mt-1">
                  {selectedLetter.subtitle}
                </p>
              </div>

              <div className="py-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#F4EFE6]/90 font-garamond">
                {selectedLetter.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {selectedLetter.signature && (
                <div className="pt-6 border-t border-white/10 text-right">
                  <p className="text-sm font-caveat text-xl text-[#D9C7F2]">
                    {selectedLetter.signature}
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Album Tracklist Modal */}
      <AnimatePresence>
        {showAlbum && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg editorial-card p-8 border border-[#DCAFCB]/40 shadow-2xl"
            >
              <button
                onClick={() => setShowAlbum(false)}
                className="absolute top-5 right-5 p-2 text-[#9BA1B4] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center pb-5 border-b border-white/10">
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#DCAFCB] font-cinzel">
                  Special Edition Tracklist
                </span>
                <h2 className="text-2xl font-cinzel text-[#F4EFE6] mt-1">
                  LOVE YOURSELF: KANAK
                </h2>
              </div>

              <div className="divide-y divide-white/10 my-4">
                {albumTracks.map((t, i) => (
                  <div key={i} className="py-3 flex justify-between items-center text-xs">
                    <span className="font-garamond text-sm text-[#F4EFE6]">{t.title}</span>
                    <span className="font-space text-[#9BA1B4]">{t.duration}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
