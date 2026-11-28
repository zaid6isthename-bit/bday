"use client";

import React, { useState, useEffect } from "react";
import { useExperience } from "@/store/ExperienceContext";

export const UniverseAwakens: React.FC = () => {
  const { setWorld, triggerEasterEgg } = useExperience();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 800);
    const t2 = setTimeout(() => setStep(2), 2000);
    const t3 = setTimeout(() => setStep(3), 3200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center pt-28">
      {/* Subtle hidden star triggers */}
      <button
        onClick={() => triggerEasterEgg("E10")}
        className="absolute top-28 right-12 text-[#9BA1B4]/25 hover:text-[#E8D8B9] transition-colors p-2 text-xs font-cinzel"
        title="Brightest Star"
      >
        ✦
      </button>

      <button
        onClick={() => triggerEasterEgg("E11")}
        className="absolute bottom-16 left-12 text-[#9A78D5]/30 hover:text-[#D9C7F2] transition-colors p-2 text-xs font-cinzel"
        title="Borahae"
      >
        ✧
      </button>

      <div className="max-w-3xl space-y-6">
        <p className="text-[11px] uppercase tracking-[0.38em] text-[#C8A96A] font-cinzel">
          Celestial Coordinates Locked
        </p>

        {/* Staggered Kinetic Typography */}
        <div className="min-h-[150px] flex flex-col justify-center items-center">
          <p
            className={`text-lg sm:text-2xl text-[#9BA1B4] font-garamond italic transition-all duration-1000 ${
              step >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Somewhere, beyond the ordinary...
          </p>

          <p
            className={`text-xl sm:text-3xl font-light text-[#D9C7F2] font-cinzel tracking-[0.15em] mt-3 transition-all duration-1000 ${
              step >= 2 ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            THERE IS A UNIVERSE.
          </p>

          <p
            className={`text-xl sm:text-2xl font-light text-[#F4EFE6] font-cinzel tracking-[0.2em] mt-3 transition-all duration-1000 ${
              step >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            AND IT BEGINS WITH YOU
          </p>
        </div>

        {/* Her Name */}
        <div className="py-4 border-y border-white/10">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-light font-cinzel tracking-[0.14em] text-[#E8D8B9]">
            KANAK TIWARI
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#9BA1B4] font-garamond italic">
            &ldquo;An entire universe, and somehow, you&apos;re still its most interesting part.&rdquo;
          </p>
        </div>

        <div className="pt-6">
          <button
            onClick={() => setWorld("observatory")}
            className="px-10 py-3.5 border border-[#C8A96A]/60 bg-[#141829]/80 text-[#F4EFE6] font-cinzel text-xs tracking-[0.25em] uppercase hover:bg-[#C8A96A] hover:text-[#0B0D17] transition-all duration-300"
          >
            Enter The Observatory
          </button>
        </div>
      </div>
    </div>
  );
};
