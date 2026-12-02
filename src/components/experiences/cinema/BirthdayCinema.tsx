"use client";

import React, { useRef, useState } from "react";
import { useExperience } from "@/store/ExperienceContext";

export const BirthdayCinema: React.FC = () => {
  const { state, toggleAudio, unlockFinale, triggerEasterEgg } = useExperience();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);

  const scenes = [
    {
      title: "Scene 01: The Cosmic Spark",
      duration: "15s",
      desc: "Somewhere in an infinite multiverse, out of 8 billion human stories, two orbits aligned in the most unexpected, extraordinary way.",
      quote: "Before this, the world was just geography. Now, every star has a purpose.",
    },
    {
      title: "Scene 02: Her Smile",
      duration: "25s",
      desc: "Her smile isn't ordinary. It has this rare magic of turning chaotic, noisy afternoons into warm lavender stillness.",
      quote: "Photographs can capture light, but none can capture how you make people feel.",
    },
    {
      title: "Scene 03: The Seven Stars & Hogwarts",
      duration: "30s",
      desc: "From the courage of Gryffindor to the seven harmonies of BTS, your passions paint the cosmos in vibrant purples and deep golds.",
      quote: "You brought magic into the mundane.",
    },
    {
      title: "Scene 04: One Hundred Little Reasons",
      duration: "40s",
      desc: "Not a hundred ways to ask for an answer, but a hundred quiet observations of why you are so deeply appreciated.",
      quote: "100 little reasons. One girl. An infinite number of ways.",
    },
    {
      title: "Scene 05: The Personal Birthday Message",
      duration: "50s",
      desc: "Happy Birthday, Kanak. May this chapter of your life be filled with boundless joy, triumphant milestones, and unconditional affection.",
      quote: "Thank you for being born.",
    },
    {
      title: "Scene 06: The Climax",
      duration: "20s",
      desc: "The film draws to a close, but the universe is only beginning. A hundred points of light await at the center of the night sky.",
      quote: "Ready for the Final Constellation?",
    },
  ];

  const handleBeginScreening = () => {
    setHasStarted(true);
    // Pause background theme if currently unmuted so the film's audio plays cleanly
    if (!state.audioMuted) {
      toggleAudio();
    }
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <div className="relative min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto flex flex-col items-center">
      <div className="text-center mb-8">
        <p className="text-[11px] font-cinzel tracking-[0.3em] uppercase text-[#C8A96A] mb-2">
          The Birthday Screening
        </p>
        <h1 className="text-3xl sm:text-5xl font-light font-cinzel text-[#F4EFE6] tracking-[0.1em]">
          OUR LITTLE UNIVERSE
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#9BA1B4] font-garamond italic">
          &ldquo;The story of you, as seen by me &mdash; a private screening for Kanak.&rdquo;
        </p>
      </div>

      {/* Main 1080p Feature Film Screen */}
      <div className="relative w-full aspect-video bg-[#04050A] border border-[#C8A96A]/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden">
        <video
          ref={videoRef}
          src="/videos/our-little-universe.mp4"
          controls={hasStarted}
          playsInline
          preload="metadata"
          onPlay={() => {
            setHasStarted(true);
            if (!state.audioMuted) toggleAudio();
          }}
          className="w-full h-full object-contain bg-black"
        />

        {!hasStarted && (
          <div
            onClick={handleBeginScreening}
            className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#07080F]/92 backdrop-blur-sm cursor-pointer group"
          >
            <span className="text-[10px] font-cinzel tracking-[0.3em] uppercase text-[#C8A96A] mb-3">
              Feature Presentation &middot; 1080p
            </span>
            <h2 className="text-2xl sm:text-4xl font-garamond font-light text-[#E8D8B9] mb-6">
              Our Little Universe
            </h2>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleBeginScreening();
              }}
              className="px-8 py-3 border border-[#C8A96A] bg-[#C8A96A]/15 text-[#E8D8B9] font-cinzel text-xs tracking-[0.25em] uppercase group-hover:bg-[#C8A96A] group-hover:text-[#0B0D17] transition-all"
            >
              Begin Screening &rarr;
            </button>
          </div>
        )}
      </div>

      {/* Companion Programme Notes */}
      <div className="w-full mt-8 editorial-card p-6 sm:p-8 border border-white/10">
        <div className="flex justify-between items-center text-[10px] font-cinzel tracking-[0.22em] uppercase text-[#C8A96A] mb-3">
          <span>Programme Notes &middot; {scenes[sceneIndex].title}</span>
          <span className="font-space text-[#9BA1B4]">
            {sceneIndex + 1} / {scenes.length}
          </span>
        </div>

        <p className="text-sm sm:text-base text-[#F4EFE6]/90 font-garamond leading-relaxed">
          {scenes[sceneIndex].desc}
        </p>
        <p className="mt-2 text-xs sm:text-sm text-[#DCAFCB] font-garamond italic">
          &ldquo;{scenes[sceneIndex].quote}&rdquo;
        </p>

        <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-cinzel tracking-[0.18em] uppercase text-[#9BA1B4]">
          <button
            type="button"
            onClick={() => setSceneIndex((prev) => Math.max(0, prev - 1))}
            disabled={sceneIndex === 0}
            className="hover:text-white disabled:opacity-30 transition-colors"
          >
            &larr; Previous Note
          </button>

          <div className="flex space-x-2">
            {scenes.map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setSceneIndex(i)}
                aria-label={`Programme note ${i + 1}`}
                className={`h-1 transition-all ${
                  sceneIndex === i ? "w-6 bg-[#C8A96A]" : "w-2 bg-white/20"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              if (sceneIndex + 1 < scenes.length) {
                setSceneIndex(sceneIndex + 1);
              } else {
                unlockFinale();
              }
            }}
            className="text-[#E8D8B9] hover:text-white transition-colors"
          >
            {sceneIndex + 1 < scenes.length ? "Next Note →" : "Final Constellation →"}
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => triggerEasterEgg("E19")}
          className="text-[11px] font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4]/70 hover:text-[#E8D8B9] transition-colors"
        >
          Trigger Birthday Chimes
        </button>
        <button
          type="button"
          onClick={unlockFinale}
          className="px-6 py-2.5 border border-[#C8A96A]/50 text-[11px] font-cinzel tracking-[0.2em] uppercase text-[#E8D8B9] hover:bg-[#C8A96A] hover:text-[#0B0D17] transition-all"
        >
          Proceed to Final Constellation &rarr;
        </button>
      </div>
    </div>
  );
};
