"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useExperience } from "@/store/ExperienceContext";
import {
  EditorialSectionHeader,
  SkylineSilhouette,
  CelestialGlyph,
  EditorialQuoteBox,
} from "@/components/ui/Ornaments";

export const CelestialObservatory: React.FC = () => {
  const { state, setWorld, triggerEasterEgg } = useExperience();
  const [moonClicks, setMoonClicks] = useState(0);

  // Easter Egg 14: Stay in observatory for 45s
  useEffect(() => {
    const timer = setTimeout(() => {
      triggerEasterEgg("E14");
    }, 45000);
    return () => clearTimeout(timer);
  }, []);

  const handleMoonClick = () => {
    const next = moonClicks + 1;
    setMoonClicks(next);
    if (next >= 5) {
      triggerEasterEgg("E09");
      setMoonClicks(0);
    }
  };

  const destinations: Array<{
    id: string;
    title: string;
    subtitle: string;
    badge: string;
    glyph: "hogwarts" | "stars" | "reasons" | "museum" | "room" | "cinema" | "finale";
  }> = [
    {
      id: "hogwarts",
      title: "The Great Hall",
      subtitle: "Hogwarts Acceptance Dispatch, Sorting Ceremony & The Daily Prophet",
      badge: "Wizarding World",
      glyph: "hogwarts",
    },
    {
      id: "seven-stars",
      title: "The Seven Stars",
      subtitle: "Seven BTS Constellations, Personal Letters & Love Yourself Suite",
      badge: "BTS Universe",
      glyph: "stars",
    },
    {
      id: "reasons",
      title: "The 100 Little Reasons",
      subtitle: "100 little things that make you, you. And 100 reasons why I adore you.",
      badge: "Enchanted Archive",
      glyph: "reasons",
    },
    {
      id: "museum",
      title: "Museum of Kanak",
      subtitle: "100 Appreciation Notes, Memory Gallery & Personality Constellation",
      badge: "Exhibition",
      glyph: "museum",
    },
    {
      id: "room-of-requirement",
      title: "Room of Requirement",
      subtitle: "Twelve Sealed 'Open When' Letters & Hidden Comfort Chamber",
      badge: "Secret Room",
      glyph: "room",
    },
    {
      id: "cinema",
      title: "The Birthday Cinema",
      subtitle: "The Story of You, As Seen by Me — Six-Scene Screening",
      badge: "Screening Room",
      glyph: "cinema",
    },
    {
      id: "finale",
      title: "The Final Constellation",
      subtitle: "100 Points of Light, The Infinity Loop & Final Handwritten Letter",
      badge: "The Finale",
      glyph: "finale",
    },
  ];

  return (
    <div className="relative min-h-screen pt-24">
      {/* Top Hero Profile Band (Wizarding World Profile Inspired) */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Identity */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <p className="text-[11px] font-cinzel tracking-[0.28em] uppercase text-[#C8A96A]">
              The Main Observatory
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-light font-cinzel text-[#F4EFE6] tracking-[0.1em]">
              KANAK TIWARI
            </h1>
            <p className="mt-2 text-xs font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4]">
              {state.sortingHatHouse ? `House ${state.sortingHatHouse}` : "A Universe of Her Own"}
            </p>
            <p className="mt-4 text-sm text-[#9BA1B4] font-garamond italic max-w-md mx-auto lg:mx-0 leading-relaxed">
              &ldquo;Somewhere beyond the ordinary world, seven stars orbit around one girl,
              holding a hundred little reasons why I&rsquo;m so glad you&rsquo;re you.&rdquo;
            </p>

            {/* Secret Moon trigger */}
            <button
              onClick={handleMoonClick}
              className="mt-4 inline-flex items-center space-x-2 text-[11px] font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4]/60 hover:text-[#E8D8B9] transition-colors"
              title="Crescent Moon"
            >
              <span>☽</span>
              <span>Lunar Observation</span>
            </button>
          </div>

          {/* Right 3-Column Identity Plaques (Matching Wizarding World Profile Cards) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div
              onClick={() => setWorld("hogwarts")}
              className="editorial-card editorial-card-hover p-5 text-center cursor-pointer flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-cinzel tracking-[0.22em] uppercase text-[#9BA1B4]">
                  Hogwarts House
                </span>
                <div className="my-3 flex justify-center">
                  <div className="relative w-14 h-14">
                    <Image
                      src={
                        state.sortingHatHouse
                          ? `/images/hogwarts/${state.sortingHatHouse.toLowerCase()}.png`
                          : "/images/hogwarts/sorting-hat.png"
                      }
                      alt={
                        state.sortingHatHouse
                          ? `${state.sortingHatHouse} Crest`
                          : "The Sorting Hat"
                      }
                      fill
                      className="object-contain"
                      sizes="56px"
                    />
                  </div>
                </div>
                <p className="font-cinzel text-base text-[#F4EFE6]">
                  {state.sortingHatHouse || "Unsorted"}
                </p>
                <p className="mt-1 text-xs font-garamond italic text-[#9BA1B4]">
                  {state.sortingHatHouse ? "Ceremony Complete" : "Visit Great Hall"}
                </p>
              </div>
              <span className="mt-4 pt-3 border-t border-white/10 text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#C8A96A]">
                Explore Hall
              </span>
            </div>

            <div
              onClick={() => setWorld("seven-stars")}
              className="editorial-card editorial-card-hover p-5 text-center cursor-pointer flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-cinzel tracking-[0.22em] uppercase text-[#9BA1B4]">
                  Seven Stars
                </span>
                <div className="my-4 flex justify-center text-[#D9C7F2]">
                  <CelestialGlyph type="stars" className="w-8 h-8" />
                </div>
                <p className="font-cinzel text-base text-[#F4EFE6]">
                  {state.visitedStarIds.length} / 7 Lit
                </p>
                <p className="mt-1 text-xs font-garamond italic text-[#9BA1B4]">
                  BTS Constellation
                </p>
              </div>
              <span className="mt-4 pt-3 border-t border-white/10 text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#D9C7F2]">
                View Stars
              </span>
            </div>

            <div
              onClick={() => setWorld("reasons")}
              className="editorial-card editorial-card-hover p-5 text-center cursor-pointer flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-cinzel tracking-[0.22em] uppercase text-[#9BA1B4]">
                  100 Little Reasons
                </span>
                <div className="my-4 flex justify-center text-[#DCAFCB]">
                  <CelestialGlyph type="reasons" className="w-8 h-8" />
                </div>
                <p className="font-cinzel text-base text-[#F4EFE6]">
                  {state.discoveredReasonIds.length} / 100
                </p>
                <p className="mt-1 text-xs font-garamond italic text-[#9BA1B4]">
                  Handwritten Notes
                </p>
              </div>
              <span className="mt-4 pt-3 border-t border-white/10 text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#DCAFCB]">
                Open Archive
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Castle Skyline Silhouette Divider */}
      <SkylineSilhouette variant="castle" className="text-[#121526]" />

      {/* Main Worlds Grid Band */}
      <section className="bg-[#121526]/90 py-14 px-4 sm:px-6 lg:px-8 border-b border-white/5">
        <div className="max-w-6xl mx-auto">
          <EditorialSectionHeader
            title="Discover Your Universe"
            subtitle="Seven realms crafted for your curiosity, each holding its own letters and secrets."
            accent="gold"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {destinations.map((dest) => {
              const isVisited = state.visitedWorlds.includes(dest.id);

              return (
                <div
                  key={dest.id}
                  onClick={() => setWorld(dest.id)}
                  className="editorial-card editorial-card-hover p-6 cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-[#C8A96A] group-hover:text-[#F4EFE6] transition-colors">
                        <CelestialGlyph type={dest.glyph} className="w-6 h-6" />
                      </span>
                      <span className="text-[10px] font-cinzel tracking-[0.18em] uppercase text-[#9BA1B4]">
                        {isVisited ? "Visited" : "Unexplored"}
                      </span>
                    </div>

                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#9A78D5] font-cinzel mb-1.5">
                      {dest.badge}
                    </p>
                    <h3 className="text-lg font-cinzel text-[#F4EFE6] tracking-wide group-hover:text-[#E8D8B9] transition-colors">
                      {dest.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#9BA1B4] font-garamond leading-relaxed">
                      {dest.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 pt-3.5 border-t border-white/10 flex items-center justify-between text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#E8D8B9]">
                    <span>Enter Realm</span>
                    <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rolling Hills Silhouette + Quote Band */}
      <SkylineSilhouette variant="hills" className="text-[#0B0D17] bg-[#121526]/90" />

      <section className="py-12 px-4 max-w-4xl mx-auto">
        <EditorialQuoteBox
          quote="100 little reasons. One girl. An infinite number of ways ordinary days feel like magic."
          attribution={`Kanakverse  ·  ${state.discoveredEasterEggIds.length} / 20 Secrets Uncovered`}
        />
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6 max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-cinzel tracking-[0.18em] uppercase text-[#9BA1B4]">
        <span>KANAKVERSE &mdash; A Universe of Her Own</span>
        <span className="font-garamond italic normal-case tracking-normal text-xs text-[#9BA1B4]">
          Crafted exclusively for Kanak Tiwari by Zaid
        </span>
      </footer>

      {/* Secret corner easter egg trigger E16 */}
      <button
        onClick={() => triggerEasterEgg("E16")}
        className="fixed bottom-4 right-4 text-[10px] text-white/15 hover:text-[#C8A96A] transition-colors p-2"
        title="A quiet star"
      >
        ✦
      </button>
    </div>
  );
};
