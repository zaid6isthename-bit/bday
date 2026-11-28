"use client";

import React, { useState } from "react";
import { useExperience } from "@/store/ExperienceContext";

export const BirthdayCinema: React.FC = () => {
  const { unlockFinale, triggerEasterEgg } = useExperience();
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

  return (
    <div className="relative min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto flex flex-col items-center justify-center">
      <div className="text-center mb-10">
        <p className="text-[11px] font-cinzel tracking-[0.3em] uppercase text-[#C8A96A] mb-2">
          The Birthday Screening
        </p>
        <h1 className="text-3xl sm:text-5xl font-light font-cinzel text-[#F4EFE6] tracking-[0.1em]">
          THE STORY OF YOU, AS SEEN BY ME
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#9BA1B4] font-garamond italic">
          &ldquo;A cinematic retrospective of your light, laughter, and magic.&rdquo;
        </p>
      </div>

      {/* Cinematic Frame */}
      <div className="relative w-full aspect-video bg-[#07080F] border border-white/15 shadow-2xl overflow-hidden flex flex-col justify-between p-6 sm:p-10">
        <div className="flex justify-between items-center text-[11px] font-cinzel tracking-[0.2em] uppercase text-[#E8D8B9]">
          <span>{scenes[sceneIndex].title}</span>
          <span className="font-space text-[#9BA1B4]">{scenes[sceneIndex].duration}</span>
        </div>

        <div className="max-w-xl mx-auto text-center space-y-4 py-8">
          <p className="text-base sm:text-xl text-[#F4EFE6] font-garamond leading-relaxed">
            {scenes[sceneIndex].desc}
          </p>
          <p className="text-xs sm:text-sm text-[#DCAFCB] font-garamond italic">
            &ldquo;{scenes[sceneIndex].quote}&rdquo;
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-4 text-[11px] font-cinzel tracking-[0.18em] uppercase text-[#9BA1B4]">
          <button
            onClick={() => setSceneIndex((prev) => Math.max(0, prev - 1))}
            disabled={sceneIndex === 0}
            className="hover:text-white disabled:opacity-30 transition-colors"
          >
            &larr; Previous Reel
          </button>

          <div className="flex space-x-2">
            {scenes.map((_, i) => (
              <button
                key={i}
                onClick={() => setSceneIndex(i)}
                className={`h-1 transition-all ${
                  sceneIndex === i ? "w-6 bg-[#C8A96A]" : "w-2 bg-white/20"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => {
              if (sceneIndex + 1 < scenes.length) {
                setSceneIndex(sceneIndex + 1);
              } else {
                unlockFinale();
              }
            }}
            className="text-[#E8D8B9] hover:text-white transition-colors"
          >
            {sceneIndex + 1 < scenes.length ? "Next Reel →" : "Final Reveal →"}
          </button>
        </div>
      </div>

      <button
        onClick={() => triggerEasterEgg("E19")}
        className="mt-8 text-[11px] font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4]/60 hover:text-[#E8D8B9] transition-colors"
      >
        Trigger Birthday Chimes
      </button>
    </div>
  );
};
