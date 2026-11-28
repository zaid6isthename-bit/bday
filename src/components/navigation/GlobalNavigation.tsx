"use client";

import React from "react";
import { motion } from "framer-motion";
import { useExperience } from "@/store/ExperienceContext";
import { Volume2, VolumeX } from "lucide-react";

export const GlobalNavigation: React.FC = () => {
  const { state, setWorld, toggleAudio, toggleAdminMode, triggerEasterEgg } = useExperience();

  if (state.activeWorld === "portal") {
    return null;
  }

  const navItems = [
    { id: "observatory", label: "Observatory" },
    { id: "hogwarts", label: "Great Hall" },
    { id: "seven-stars", label: "Seven Stars" },
    { id: "reasons", label: "100 Reasons" },
    { id: "museum", label: "Museum" },
    { id: "room-of-requirement", label: "Secret Room" },
    { id: "cinema", label: "Cinema" },
    { id: "finale", label: "Finale" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B0D17]/85 backdrop-blur-md border-b border-white/10">
      {/* Top Row: Centered Wordmark + Minimal Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => triggerEasterEgg("E11")}
            className="text-[10px] font-cinzel tracking-[0.22em] uppercase text-[#9BA1B4] hover:text-[#D9C7F2] transition-colors"
            title="Borahae"
          >
            EST. 2026
          </button>
        </div>

        <button
          onClick={() => setWorld("observatory")}
          className="font-cinzel text-base sm:text-lg tracking-[0.26em] uppercase text-[#E8D8B9] hover:text-white transition-colors"
        >
          KANAKVERSE
        </button>

        <div className="flex items-center space-x-3">
          <button
            onClick={toggleAudio}
            title={state.audioMuted ? "Unmute Ambient Audio" : "Mute Audio"}
            className="text-[#9BA1B4] hover:text-[#F4EFE6] transition-colors p-1"
          >
            {state.audioMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-[#C8A96A]" />
            )}
          </button>

          <button
            onClick={toggleAdminMode}
            title="Creator Mode (Ctrl+Shift+Z)"
            className={`text-[10px] font-cinzel tracking-[0.18em] uppercase transition-colors ${
              state.adminMode ? "text-[#C8A96A]" : "text-[#9BA1B4] hover:text-[#F4EFE6]"
            }`}
          >
            Archive
          </button>
        </div>
      </div>

      {/* Second Row: Clean Wizarding World-style Editorial Nav with gliding underline */}
      <nav className="border-t border-white/5 bg-[#090B14]/70">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-start sm:justify-center overflow-x-auto scrollbar-none gap-5 sm:gap-7 h-9">
          {navItems.map((item) => {
            const isActive = state.activeWorld === item.id;
            const isVisited = state.visitedWorlds.includes(item.id);

            return (
              <button
                key={item.id}
                onClick={() => setWorld(item.id)}
                className={`relative h-full flex items-center whitespace-nowrap text-[10px] sm:text-[11px] font-cinzel tracking-[0.18em] uppercase transition-colors ${
                  isActive
                    ? "text-[#F4EFE6]"
                    : isVisited
                    ? "text-[#9BA1B4] hover:text-[#F4EFE6]"
                    : "text-[#9BA1B4]/70 hover:text-[#F4EFE6]"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C8A96A]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
