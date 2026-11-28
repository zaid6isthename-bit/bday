"use client";

import React, { useState } from "react";
import { useExperience } from "@/store/ExperienceContext";

export const SecretPortal: React.FC = () => {
  const { enterUniverse, triggerEasterEgg } = useExperience();
  const [isExpanding, setIsExpanding] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);

  const handleEnter = () => {
    setIsExpanding(true);
    setTimeout(() => {
      enterUniverse();
    }, 1600);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden">
      {/* Subtle Hogwarts Letter whisper */}
      <button
        className="absolute top-8 text-xs text-[#9BA1B4]/60 font-garamond italic hover:text-[#E8D8B9] transition-colors cursor-pointer"
        onClick={() => {
          setHintVisible(true);
          triggerEasterEgg("E02");
        }}
      >
        Psst... Miss Tiwari, your Hogwarts letter is overdue.
      </button>

      {/* Atmospheric Celestial Astrolabe Portal */}
      <div className="relative mb-12 flex items-center justify-center">
        <div
          className={`absolute rounded-full transition-all duration-1000 ${
            isExpanding
              ? "w-[300vw] h-[300vw] bg-radial from-[#9A78D5]/40 via-[#0B0D17] to-transparent scale-150 blur-3xl opacity-100"
              : "w-64 h-64 sm:w-80 sm:h-80 bg-radial from-[#9A78D5]/15 via-[#141829]/40 to-transparent blur-2xl animate-pulse-slow"
          }`}
        />

        <div
          onClick={handleEnter}
          className={`relative rounded-full border border-[#C8A96A]/30 flex items-center justify-center cursor-pointer transition-all duration-1000 group ${
            isExpanding ? "scale-[8] opacity-0" : "w-52 h-52 sm:w-64 sm:h-64 hover:border-[#C8A96A]/70"
          }`}
        >
          <div
            className="w-40 h-40 sm:w-52 sm:h-52 rounded-full border border-white/15 border-dashed animate-spin"
            style={{ animationDuration: "36s" }}
          />
          <div className="absolute w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-[#9A78D5]/30" />

          {/* Minimalist Star Crest */}
          <svg
            viewBox="0 0 48 48"
            fill="none"
            className="absolute w-10 h-10 text-[#E8D8B9] group-hover:scale-110 transition-transform duration-500"
          >
            <path
              d="M24 4L27.5 20.5L44 24L27.5 27.5L24 44L20.5 27.5L4 24L20.5 20.5L24 4Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="24" cy="24" r="2.5" fill="currentColor" />
          </svg>
        </div>
      </div>

      {/* Editorial Inscriptions */}
      <div
        className={`max-w-xl transition-all duration-700 ${
          isExpanding ? "opacity-0 translate-y-6" : "opacity-100"
        }`}
      >
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#C8A96A] font-cinzel mb-4">
          Confidential Project 001 &mdash; 2026
        </p>
        <h1 className="text-3xl sm:text-5xl font-light font-cinzel text-[#F4EFE6] tracking-[0.08em] leading-tight">
          THERE IS A LITTLE UNIVERSE SOMEWHERE.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#9BA1B4] font-garamond italic">
          And it has been quietly waiting for you, Kanak.
        </p>

        <div className="mt-10">
          <button
            onClick={handleEnter}
            className="px-9 py-3.5 border border-[#C8A96A]/60 bg-[#141829]/80 text-[#F4EFE6] font-cinzel tracking-[0.25em] uppercase text-xs hover:bg-[#C8A96A] hover:text-[#0B0D17] transition-all duration-300"
          >
            Discover Your Universe
          </button>
        </div>

        {hintVisible && (
          <p className="mt-5 text-xs text-[#E8D8B9] font-garamond italic animate-fade-in">
            &ldquo;We solemnly swear we are up to something unforgettable.&rdquo;
          </p>
        )}
      </div>
    </div>
  );
};
