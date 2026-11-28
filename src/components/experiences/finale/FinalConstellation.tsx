"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useExperience } from "@/store/ExperienceContext";

export const FinalConstellation: React.FC = () => {
  const { reasons, letters, triggerEasterEgg, setWorld } = useExperience();
  const [finaleUnsealed, setFinaleUnsealed] = useState(false);

  const reason100 = reasons.find((r) => r.id === 100);
  const finalLetter = letters.find((l) => l.id === "final-birthday-letter");

  // 100 points of light arranged along a lemniscate (infinity symbol)
  const infinityPoints = useMemo(() => {
    return Array.from({ length: 100 }, (_, i) => {
      const t = (i / 100) * Math.PI * 2;
      const denom = 1 + Math.sin(t) * Math.sin(t);
      const x = 180 + (125 * Math.cos(t)) / denom;
      const y = 90 + (125 * Math.sin(t) * Math.cos(t)) / denom;
      return {
        id: i + 1,
        x,
        y,
        delay: i * 0.022,
        r: i === 99 ? 2.8 : i % 5 === 0 ? 1.9 : 1.3,
      };
    });
  }, []);

  // 7 surrounding stars (BTS constellation halo)
  const sevenStars = [
    { x: 35, y: 35 },
    { x: 180, y: 16 },
    { x: 325, y: 35 },
    { x: 342, y: 120 },
    { x: 255, y: 162 },
    { x: 105, y: 162 },
    { x: 18, y: 120 },
  ];

  const handleUnsealFinale = () => {
    setFinaleUnsealed(true);
    triggerEasterEgg("E18");
    triggerEasterEgg("E20");
  };

  return (
    <div className="relative min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
      {/* 100-Point Infinity Constellation + Seven Surrounding Stars */}
      <div className="w-full max-w-md mb-6">
        <svg viewBox="0 0 360 180" className="w-full h-auto overflow-visible">
          {/* Surrounding Seven Stars */}
          {sevenStars.map((s, idx) => (
            <motion.circle
              key={`seven-${idx}`}
              cx={s.x}
              cy={s.y}
              r={2.2}
              fill="#D9C7F2"
              initial={{ opacity: 0.15 }}
              animate={{ opacity: [0.35, 0.95, 0.35] }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                delay: idx * 0.4,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* 100 Points of Light forming the Infinity Constellation */}
          {infinityPoints.map((pt) => (
            <motion.circle
              key={pt.id}
              cx={pt.x}
              cy={pt.y}
              r={pt.r}
              fill={pt.id === 100 ? "#E8D8B9" : "#C8A96A"}
              initial={{ opacity: 0.08, scale: 0.6 }}
              animate={{
                opacity: finaleUnsealed ? 0.95 : [0.25, 0.85, 0.25],
                scale: 1,
              }}
              transition={{
                duration: finaleUnsealed ? 0.8 : 4,
                delay: pt.delay,
                repeat: finaleUnsealed ? 0 : Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </svg>
      </div>

      <div className="space-y-3 max-w-2xl mb-10">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#C8A96A] font-cinzel">
          The Final Constellation
        </p>
        <h1 className="text-3xl sm:text-5xl font-light font-cinzel text-[#F4EFE6] tracking-[0.12em]">
          100 REASONS. ONE GIRL.
        </h1>
        <p className="text-base sm:text-xl text-[#9BA1B4] font-garamond italic">
          &ldquo;A hundred points of light, and an infinity of things still left to notice.&rdquo;
        </p>
      </div>

      {!finaleUnsealed ? (
        <div className="editorial-card p-10 border border-[#C8A96A]/45 max-w-xl w-full text-center space-y-6">
          <h3 className="text-2xl font-cinzel tracking-[0.2em] text-[#E8D8B9]">
            THE HUNDREDTH NOTE &amp; FINAL LETTER
          </h3>

          <p className="text-sm text-[#9BA1B4] font-garamond italic leading-relaxed">
            You have walked through Hogwarts halls, journeyed through the seven stars,
            and gathered a hundred little reasons why you are cherished. One final letter awaits.
          </p>

          <button
            onClick={handleUnsealFinale}
            className="w-full py-3.5 border border-[#C8A96A] bg-[#C8A96A]/15 text-[#E8D8B9] font-cinzel text-xs uppercase tracking-[0.25em] hover:bg-[#C8A96A] hover:text-[#0B0D17] transition-all"
          >
            Illuminate the Constellation &amp; Unseal Letter
          </button>
        </div>
      ) : (
        <div className="space-y-12 w-full animate-fade-in">
          {reason100 && (
            <div className="editorial-card p-8 sm:p-12 border border-[#C8A96A]/60 text-center max-w-2xl mx-auto">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#C8A96A] font-cinzel">
                Reason 100 &mdash; {reason100.title}
              </span>
              <div className="mt-6 space-y-4 text-lg sm:text-xl text-[#F4EFE6] font-garamond italic leading-relaxed">
                {reason100.message.split("\n\n").map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          )}

          <div className="editorial-card p-8 sm:p-12 border border-white/15 text-left max-w-2xl mx-auto space-y-5 font-garamond text-base sm:text-lg leading-relaxed text-[#F4EFE6]">
            <h3 className="text-2xl font-cinzel text-[#E8D8B9] text-center border-b border-white/10 pb-5">
              {finalLetter?.title}
            </h3>

            {finalLetter?.content.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}

            <div className="pt-6 border-t border-white/10 text-right font-caveat text-2xl text-[#E8D8B9]">
              Made with all my love. &mdash; Zaid
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setWorld("reasons")}
              className="px-7 py-2.5 border border-[#C8A96A]/45 text-[11px] font-cinzel tracking-[0.2em] uppercase text-[#E8D8B9] hover:bg-[#C8A96A] hover:text-[#0B0D17] transition-colors"
            >
              Visit The 100 Little Reasons
            </button>
            <button
              onClick={() => setWorld("observatory")}
              className="px-7 py-2.5 border border-white/15 text-[11px] font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4] hover:text-white hover:border-[#C8A96A] transition-colors"
            >
              Return to Observatory
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
