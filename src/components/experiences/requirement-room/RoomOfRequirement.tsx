"use client";

import React, { useState } from "react";
import { useExperience } from "@/store/ExperienceContext";
import { X } from "lucide-react";
import { EditorialSectionHeader, CelestialGlyph } from "@/components/ui/Ornaments";

export const RoomOfRequirement: React.FC = () => {
  const { letters, triggerEasterEgg, openLetter } = useExperience();
  const [wallClicks, setWallClicks] = useState(0);
  const [roomUnlocked, setRoomUnlocked] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState<any | null>(null);
  const [comfortMessage, setComfortMessage] = useState<string | null>(null);

  const openWhenLetters = letters.filter((l) => l.category === "open-when");

  const handleWallClick = () => {
    const next = wallClicks + 1;
    setWallClicks(next);
    if (next >= 3) {
      setRoomUnlocked(true);
      triggerEasterEgg("E04");
    }
  };

  const randomComforts = [
    "You are doing better than you give yourself credit for.",
    "Drink a warm sip of tea, take a deep breath, and remember Zaid loves you immensely.",
    "Nothing in this world can dim the brilliance of who you are.",
    "Bad days don't define your story; they just make the sunny chapters feel sweeter.",
    "You are capable of moving mountains, Miss Tiwari.",
  ];

  return (
    <div className="relative min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex flex-col items-center justify-center">
      {!roomUnlocked ? (
        <div className="text-center max-w-xl w-full">
          <div
            onClick={handleWallClick}
            className="w-full h-80 editorial-card border border-dashed border-[#C8A96A]/35 flex flex-col items-center justify-center p-8 cursor-pointer hover:border-[#C8A96A]/80 transition-all group"
          >
            <div className="text-[#C8A96A]/60 group-hover:text-[#C8A96A] transition-colors mb-5">
              <CelestialGlyph type="room" className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-cinzel tracking-[0.2em] uppercase text-[#F4EFE6]">
              A Blank Stone Wall
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-[#9BA1B4] font-garamond italic text-center leading-relaxed max-w-md">
              &ldquo;Sometimes, the things we need most are hidden behind the things we haven&apos;t discovered yet.&rdquo;
            </p>
            <span className="mt-8 text-[10px] font-cinzel uppercase tracking-[0.25em] text-[#C8A96A]">
              Pace past the wall three times ({wallClicks} / 3)
            </span>
          </div>
        </div>
      ) : (
        <div className="w-full">
          <div className="text-center mb-10">
            <p className="text-[11px] font-cinzel tracking-[0.3em] uppercase text-[#C8A96A] mb-2">
              Chamber of Comfort &amp; Letters
            </p>
            <h1 className="text-5xl sm:text-6xl font-harryp harryp-metallic tracking-[0.04em] leading-none py-1">
              The Room of Requirement
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#9BA1B4] font-garamond italic">
              &ldquo;Twelve sealed letters for twelve different weather forecasts of the heart.&rdquo;
            </p>

            <div className="mt-6">
              <button
                onClick={() =>
                  setComfortMessage(
                    randomComforts[Math.floor(Math.random() * randomComforts.length)]
                  )
                }
                className="px-5 py-2 border border-[#C8A96A]/40 text-[11px] font-cinzel tracking-[0.2em] uppercase text-[#E8D8B9] hover:border-[#C8A96A] transition-colors"
              >
                Draw Instant Comfort Note
              </button>
            </div>

            {comfortMessage && (
              <div className="mt-5 p-4 editorial-card max-w-md mx-auto border-[#C8A96A]/40 text-[#E8D8B9] text-sm font-garamond italic">
                &ldquo;{comfortMessage}&rdquo;
              </div>
            )}
          </div>

          <EditorialSectionHeader title="Open When Envelopes" accent="gold" />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {openWhenLetters.map((letter) => (
              <div
                key={letter.id}
                onClick={() => {
                  setSelectedLetter(letter);
                  openLetter(letter.id);
                }}
                className="editorial-card editorial-card-hover p-5 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-cinzel uppercase tracking-[0.2em] text-[#C8A96A]">
                    Sealed Envelope
                  </span>
                  <h4 className="text-sm font-cinzel text-[#F4EFE6] mt-1.5">
                    {letter.title}
                  </h4>
                  <p className="text-xs text-[#9BA1B4] font-garamond italic mt-1.5">
                    {letter.subtitle}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-cinzel tracking-[0.18em] uppercase text-[#E8D8B9]">
                  <span>Break Seal</span>
                  <span>&rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Letter Reading Modal */}
      {selectedLetter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto editorial-card p-8 sm:p-10 border border-[#C8A96A]/50 shadow-2xl">
            <button
              onClick={() => setSelectedLetter(null)}
              className="absolute top-5 right-5 p-2 text-[#9BA1B4] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] uppercase tracking-[0.28em] text-[#C8A96A] font-cinzel">
              Open When Inscription
            </span>
            <h2 className="text-2xl font-cinzel text-[#F4EFE6] mt-1.5 mb-5">
              {selectedLetter.title}
            </h2>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#F4EFE6]/90 font-garamond">
              {selectedLetter.content.map((p: string, idx: number) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {selectedLetter.signature && (
              <div className="mt-6 pt-4 border-t border-white/10 text-right font-caveat text-xl text-[#E8D8B9]">
                {selectedLetter.signature}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
