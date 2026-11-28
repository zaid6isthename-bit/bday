"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { ExperienceState, Reason, Letter, EasterEgg, Memory, AppreciationNote } from "@/types";
import { initialReasons } from "@/data/reasons";
import { initialLetters } from "@/data/letters";
import { initialEasterEggs } from "@/data/easter-eggs";
import { initialMemories } from "@/data/memories";
import { initialAppreciations } from "@/data/appreciation";

interface ExperienceContextType {
  state: ExperienceState;
  reasons: Reason[];
  letters: Letter[];
  easterEggs: EasterEgg[];
  memories: Memory[];
  appreciations: AppreciationNote[];
  setWorld: (world: string) => void;
  enterUniverse: () => void;
  markReasonDiscovered: (id: number) => void;
  markReasonsIntroOpened: () => void;
  updateReason: (id: number, message: string, title?: string) => void;
  openLetter: (id: string) => void;
  triggerEasterEgg: (id: string) => void;
  visitStar: (id: string) => void;
  toggleAudio: () => void;
  toggleAppreciationFavourite: (id: number) => void;
  setSortingHouse: (house: "Gryffindor" | "Ravenclaw" | "Hufflepuff" | "Slytherin") => void;
  unlockFinale: () => void;
  toggleAdminMode: () => void;
  resetProgress: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const defaultState: ExperienceState = {
  hasEnteredUniverse: false,
  activeWorld: "portal",
  visitedWorlds: [],
  discoveredReasonIds: [],
  hasOpenedReasonsIntro: false,
  openedLetterIds: [],
  discoveredEasterEggIds: [],
  visitedStarIds: [],
  audioMuted: true,
  ambientSoundPlaying: false,
  performanceTier: "balanced",
  favouriteAppreciations: [],
  sortingHatHouse: undefined,
  adminMode: false,
};

const ExperienceContext = createContext<ExperienceContextType | null>(null);

export const ExperienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ExperienceState>(defaultState);
  const [reasons, setReasons] = useState<Reason[]>(initialReasons);
  const [letters] = useState<Letter[]>(initialLetters);
  const [easterEggs] = useState<EasterEgg[]>(initialEasterEggs);
  const [memories] = useState<Memory[]>(initialMemories);
  const [appreciations] = useState<AppreciationNote[]>(initialAppreciations);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize persistent theme audio element (looping, paused until unmuted)
  useEffect(() => {
    const audio = new Audio("/audio/theme.mp3");
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.65;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Load persistence
  useEffect(() => {
    try {
      const saved = localStorage.getItem("kanakverse_state_v2");
      if (saved) {
        const parsed = JSON.parse(saved);
        // Migrate legacy "proposals" route if present
        if (parsed.activeWorld === "proposals") {
          parsed.activeWorld = "reasons";
        }
        // Always start muted on fresh page load so UI state matches browser autoplay rules
        setState((prev) => ({ ...prev, ...parsed, audioMuted: true, ambientSoundPlaying: false }));
      }
      const savedReasons = localStorage.getItem("kanakverse_reasons_v2");
      if (savedReasons) {
        setReasons(JSON.parse(savedReasons));
      }
    } catch {
      // Ignore local storage error
    }

    // Developer console secret egg E15
    console.log(
      "%c✨ SYSTEM INITIALISED ✨\nUSER: KANAK TIWARI\nSTATUS: EXTRAORDINARY\nUNIVERSE: CREATED\nREASON: SOMEONE THINKS THE WORLD IS MORE BEAUTIFUL WITH HER IN IT.\nAUTHOR: ZAID\nEND OF TRANSMISSION.",
      "color: #9A78D5; font-size: 14px; font-weight: bold; background: #100D1D; padding: 12px; border-radius: 8px; border: 1px solid #9A78D5;"
    );
  }, []);

  // Save persistence
  useEffect(() => {
    try {
      localStorage.setItem("kanakverse_state_v2", JSON.stringify(state));
    } catch {
      // Ignore
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const enterUniverse = () => {
    setState((prev) => ({
      ...prev,
      hasEnteredUniverse: true,
      activeWorld: "awakens",
      visitedWorlds: Array.from(new Set([...prev.visitedWorlds, "portal", "awakens"])),
    }));
  };

  const setWorld = (world: string) => {
    const normalized = world === "proposals" ? "reasons" : world;
    setState((prev) => ({
      ...prev,
      activeWorld: normalized,
      visitedWorlds: Array.from(new Set([...prev.visitedWorlds, normalized])),
    }));
  };

  const markReasonDiscovered = (id: number) => {
    setReasons((prev) => prev.map((r) => (r.id === id ? { ...r, discovered: true } : r)));
    setState((prev) => ({
      ...prev,
      discoveredReasonIds: Array.from(new Set([...prev.discoveredReasonIds, id])),
    }));
  };

  const markReasonsIntroOpened = () => {
    setState((prev) => ({
      ...prev,
      hasOpenedReasonsIntro: true,
    }));
  };

  const updateReason = (id: number, message: string, title?: string) => {
    setReasons((prev) => {
      const updated = prev.map((r) =>
        r.id === id
          ? {
              ...r,
              message,
              title: title || r.title,
              isPersonalised: !message.includes("[ADD A SPECIFIC"),
            }
          : r
      );
      try {
        localStorage.setItem("kanakverse_reasons_v2", JSON.stringify(updated));
      } catch {}
      return updated;
    });
    showToast(`Updated Reason #${String(id).padStart(2, "0")}`);
  };

  const openLetter = (id: string) => {
    setState((prev) => ({
      ...prev,
      openedLetterIds: Array.from(new Set([...prev.openedLetterIds, id])),
    }));
  };

  const triggerEasterEgg = (id: string) => {
    const egg = easterEggs.find((e) => e.id === id);
    if (!egg) return;

    setState((prev) => {
      if (prev.discoveredEasterEggIds.includes(id)) return prev;
      return {
        ...prev,
        discoveredEasterEggIds: [...prev.discoveredEasterEggIds, id],
      };
    });

    showToast(`Secret Discovered: ${egg.title}! ${egg.secretPayload || ""}`);
  };

  const visitStar = (id: string) => {
    setState((prev) => {
      const updated = Array.from(new Set([...prev.visitedStarIds, id]));
      if (updated.length === 7 && !prev.discoveredEasterEggIds.includes("E05")) {
        setTimeout(() => triggerEasterEgg("E05"), 1000);
      }
      return {
        ...prev,
        visitedStarIds: updated,
      };
    });
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    const nextMuted = !state.audioMuted;
    if (audio) {
      if (nextMuted) {
        // Pause without resetting currentTime so it resumes from exact position
        audio.pause();
      } else {
        audio.play().catch(() => {
          // Ignore autoplay restriction errors if any
        });
      }
    }
    setState((prev) => ({
      ...prev,
      audioMuted: nextMuted,
      ambientSoundPlaying: !nextMuted,
    }));
  };

  const toggleAppreciationFavourite = (id: number) => {
    setState((prev) => {
      const isFav = prev.favouriteAppreciations.includes(id);
      return {
        ...prev,
        favouriteAppreciations: isFav
          ? prev.favouriteAppreciations.filter((i) => i !== id)
          : [...prev.favouriteAppreciations, id],
      };
    });
  };

  const setSortingHouse = (house: "Gryffindor" | "Ravenclaw" | "Hufflepuff" | "Slytherin") => {
    setState((prev) => ({
      ...prev,
      sortingHatHouse: house,
    }));
    triggerEasterEgg("E06");
  };

  const unlockFinale = () => {
    setState((prev) => ({
      ...prev,
      activeWorld: "finale",
      visitedWorlds: Array.from(new Set([...prev.visitedWorlds, "finale"])),
    }));
    triggerEasterEgg("E18");
  };

  const toggleAdminMode = () => {
    setState((prev) => ({
      ...prev,
      adminMode: !prev.adminMode,
    }));
  };

  const resetProgress = () => {
    setState(defaultState);
    setReasons(initialReasons);
    localStorage.removeItem("kanakverse_state_v2");
    localStorage.removeItem("kanakverse_reasons_v2");
    showToast("Universe memory refreshed.");
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "z") {
        e.preventDefault();
        toggleAdminMode();
        showToast("Creator Mode Toggled");
      }
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        triggerEasterEgg("E15");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <ExperienceContext.Provider
      value={{
        state,
        reasons,
        letters,
        easterEggs,
        memories,
        appreciations,
        setWorld,
        enterUniverse,
        markReasonDiscovered,
        markReasonsIntroOpened,
        updateReason,
        openLetter,
        triggerEasterEgg,
        visitStar,
        toggleAudio,
        toggleAppreciationFavourite,
        setSortingHouse,
        unlockFinale,
        toggleAdminMode,
        resetProgress,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
};

export const useExperience = () => {
  const context = useContext(ExperienceContext);
  if (!context) {
    throw new Error("useExperience must be used within an ExperienceProvider");
  }
  return context;
};
