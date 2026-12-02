"use client";

import React, { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useExperience } from "@/store/ExperienceContext";
import { X } from "lucide-react";
import Image from "next/image";
import { EditorialSectionHeader, EditorialQuoteBox } from "@/components/ui/Ornaments";

/* ─── SVG noise filter used for parchment grain ─── */
const ParchmentFilters: React.FC = () => (
  <svg className="absolute w-0 h-0" aria-hidden="true">
    <defs>
      <filter id="paper-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch" result="noise" />
        <feColorMatrix type="saturate" values="0" in="noise" result="desaturated" />
        <feBlend in="SourceGraphic" in2="desaturated" mode="multiply" result="grained" />
      </filter>
      <filter id="rough-edge">
        <feTurbulence type="turbulence" baseFrequency="0.04" numOctaves="5" result="turbulence" />
        <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="4" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>
);

/* ─── transition presets ─── */
const easeOut = [0.22, 1, 0.36, 1] as const;
const tabMotion = {
  initial: { opacity: 0, y: 12, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -8, filter: "blur(4px)" },
  transition: { duration: 0.4, ease: easeOut },
};

export const GreatHall: React.FC = () => {
  const { state, setSortingHouse, triggerEasterEgg, openLetter } = useExperience();
  const [activeTab, setActiveTab] = useState<"acceptance" | "sorting" | "prophet">("acceptance");
  const [envelopeStage, setEnvelopeStage] = useState<"front" | "back" | "opened">("front");
  const [quizIndex, setQuizIndex] = useState(0);
  const [scores, setScores] = useState<Record<HouseName, number>>({
    Gryffindor: 0,
    Ravenclaw: 4,
    Hufflepuff: 0,
    Slytherin: 0,
  });
  const [isSorting, setIsSorting] = useState(false);
  const [retakingQuiz, setRetakingQuiz] = useState(false);
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  type HouseName = "Gryffindor" | "Ravenclaw" | "Hufflepuff" | "Slytherin";

  /* ═══════════════════════════════════════════════════════════
     SORTING QUIZ DATA
     ═══════════════════════════════════════════════════════════ */
  const sortingQuestions: Array<{
    question: string;
    options: Array<{
      label: string;
      weights: Partial<Record<HouseName, number>>;
    }>;
  }> = [
    {
      question: "Dawn or dusk\u2014which hour feels most like your own?",
      options: [
        { label: "Dusk, when the first stars appear and the library lamps are lit", weights: { Ravenclaw: 3 } },
        { label: "Midnight, when the corridors whisper secrets", weights: { Slytherin: 2, Ravenclaw: 1 } },
        { label: "Golden morning, full of warmth and quiet comfort", weights: { Hufflepuff: 2, Ravenclaw: 0.5 } },
        { label: "High noon, ready for an unexpected adventure", weights: { Gryffindor: 2 } },
      ],
    },
    {
      question: "Which would you choose on a free evening at Hogwarts?",
      options: [
        { label: "A quiet tower full of rare books, stargazing charts, and music", weights: { Ravenclaw: 3 } },
        { label: "A secret passage leading beyond the castle grounds", weights: { Gryffindor: 2, Ravenclaw: 0.5 } },
        { label: "A warm fire by the kitchens with hot cocoa and laughter", weights: { Hufflepuff: 2, Ravenclaw: 0.5 } },
        { label: "Mastering a complex enchantment no one else has figured out", weights: { Slytherin: 2, Ravenclaw: 1 } },
      ],
    },
    {
      question: "If you found a mysterious locked door in the castle, you would:",
      options: [
        { label: "Examine the runes and solve the riddle etched into the stone", weights: { Ravenclaw: 3 } },
        { label: "Cast Alohomora immediately and step inside", weights: { Gryffindor: 2 } },
        { label: "Check if anyone inside needs a helping hand", weights: { Hufflepuff: 2 } },
        { label: "Discover what hidden power or treasure lies behind it", weights: { Slytherin: 2 } },
      ],
    },
    {
      question: "What do you value most in the people closest to your heart?",
      options: [
        { label: "A curious mind, thoughtful conversations, and effortless wit", weights: { Ravenclaw: 3 } },
        { label: "Unwavering loyalty, warmth, and gentle kindness", weights: { Hufflepuff: 2, Ravenclaw: 0.5 } },
        { label: "Fierce courage to stand beside you through any storm", weights: { Gryffindor: 2 } },
        { label: "Quiet ambition and devotion to building a life together", weights: { Slytherin: 2, Ravenclaw: 0.5 } },
      ],
    },
    {
      question: "A riddle stands between you and the common room. You feel:",
      options: [
        { label: "Delighted\u2014nothing wakes your mind up like a clever puzzle", weights: { Ravenclaw: 3 } },
        { label: "Amused, and ready to trade jokes until someone opens it", weights: { Hufflepuff: 2, Ravenclaw: 1 } },
        { label: "Determined to crack it faster than anyone else", weights: { Slytherin: 2, Ravenclaw: 0.5 } },
        { label: "Impatient\u2014you\u2019d rather climb through the window", weights: { Gryffindor: 2 } },
      ],
    },
    {
      question: "Which enchanted object draws your gaze first?",
      options: [
        { label: "An ancient celestial globe mapping constellations yet unnamed", weights: { Ravenclaw: 3 } },
        { label: "A silver pocket watch that turns back a single favourite hour", weights: { Ravenclaw: 2, Slytherin: 1 } },
        { label: "A warm lantern that never goes out in the dark", weights: { Hufflepuff: 2, Ravenclaw: 0.5 } },
        { label: "A golden compass that points toward the unknown", weights: { Gryffindor: 2 } },
      ],
    },
  ];

  const houseData: Record<HouseName, {
    name: string;
    image: string;
    emblem: string;
    colours: string;
    ghost: string;
    quote: string;
    prefectNote: string;
  }> = {
    Gryffindor: {
      name: "Gryffindor",
      image: "/images/hogwarts/gryffindor.png",
      emblem: "Lion",
      colours: "Scarlet & Gold",
      ghost: "Nearly Headless Nick",
      quote: "You might belong in Gryffindor, where dwell the brave at heart. Their daring, nerve, and chivalry set Gryffindors apart.",
      prefectNote: "Welcome to Gryffindor Tower. Your courage, warmth, and fearless laugh brighten every corridor\u2014and honestly, Zaid never stood a chance against that smile.",
    },
    Ravenclaw: {
      name: "Ravenclaw",
      image: "/images/hogwarts/ravenclaw.png",
      emblem: "Eagle",
      colours: "Blue & Bronze",
      ghost: "Grey Lady",
      quote: "Or yet in wise old Ravenclaw, if you\u2019ve a ready mind, where those of wit and learning will always find their kind.",
      prefectNote: "Welcome to Ravenclaw Tower. Our emblem is the eagle, which soars where others cannot climb. Your curiosity, quick wit, and thoughtful mind make every conversation unforgettable.",
    },
    Hufflepuff: {
      name: "Hufflepuff",
      image: "/images/hogwarts/hufflepuff.png",
      emblem: "Badger",
      colours: "Yellow & Black",
      ghost: "Fat Friar",
      quote: "You might belong in Hufflepuff, where they are just and loyal. Those patient Hufflepuffs are true, and unafraid of toil.",
      prefectNote: "Welcome to the Hufflepuff Basement. Warmth, fierce loyalty, and genuine kindness live here\u2014every single quality that makes you the safest place in the universe.",
    },
    Slytherin: {
      name: "Slytherin",
      image: "/images/hogwarts/slytherin.png",
      emblem: "Serpent",
      colours: "Green & Silver",
      ghost: "Bloody Baron",
      quote: "Or perhaps in Slytherin you\u2019ll make your real friends, those cunning folks use any means to achieve their ends.",
      prefectNote: "Welcome to the Slytherin Dungeons. Unmatched ambition, quiet grace, and an unstoppable spark\u2014you turn every goal you set into magic.",
    },
  };

  /* ═══════════════════════════════════════════════════════════
     QUIZ LOGIC
     ═══════════════════════════════════════════════════════════ */
  const handleQuizAnswer = useCallback(
    (weights: Partial<Record<HouseName, number>>) => {
      const nextScores = { ...scores };
      (Object.keys(weights) as HouseName[]).forEach((house) => {
        nextScores[house] = (nextScores[house] || 0) + (weights[house] || 0);
      });
      setScores(nextScores);

      if (quizIndex + 1 < sortingQuestions.length) {
        setQuizIndex(quizIndex + 1);
      } else {
        setIsSorting(true);
        setTimeout(() => {
          const order: HouseName[] = ["Ravenclaw", "Gryffindor", "Hufflepuff", "Slytherin"];
          let winningHouse: HouseName = "Ravenclaw";
          let bestScore = -1;
          for (const h of order) {
            if (nextScores[h] > bestScore) {
              bestScore = nextScores[h];
              winningHouse = h;
            }
          }
          setSortingHouse(winningHouse);
          setIsSorting(false);
          setRetakingQuiz(false);
        }, 1400);
      }
    },
    [scores, quizIndex, sortingQuestions.length, setSortingHouse],
  );

  const handleRetakeQuiz = useCallback(() => {
    setQuizIndex(0);
    setScores({ Gryffindor: 0, Ravenclaw: 4, Hufflepuff: 0, Slytherin: 0 });
    setRetakingQuiz(true);
  }, []);

  /* ═══════════════════════════════════════════════════════════
     RENDER
     ═══════════════════════════════════════════════════════════ */
  return (
    <div className="relative min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <ParchmentFilters />

      {/* ── Header ── */}
      <div className="text-center mb-10">
        <p className="text-[11px] font-cinzel tracking-[0.3em] uppercase text-[#C8A96A] mb-2">
          The Great Hall of Hogwarts
        </p>
        <h1 className="text-5xl sm:text-7xl font-harryp harryp-metallic tracking-[0.04em] leading-none py-1">
          Wizarding World of Kanak
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#9BA1B4] font-garamond italic">
          &ldquo;Happiness can be found, even in the darkest of times, if one only remembers to turn to you.&rdquo;
        </p>

        {/* Sub-navigation tabs */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8 border-b border-white/10 pb-3">
          {([
            { id: "acceptance", label: "Acceptance Letter" },
            { id: "sorting", label: "Sorting Ceremony" },
            { id: "prophet", label: "The Daily Prophet" },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative pb-2 text-xs font-cinzel tracking-[0.2em] uppercase transition-colors ${
                activeTab === tab.id
                  ? "text-[#E8D8B9]"
                  : "text-[#9BA1B4] hover:text-[#F4EFE6]"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.span
                  layoutId="great-hall-tab-underline"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C8A96A]"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── Tab content ── */}
      <AnimatePresence mode="wait">
        <motion.div key={activeTab} {...tabMotion}>

          {/* ════════════════════════════════════════════════════════════════
              TAB 1: ACCEPTANCE LETTER — Ultra-realistic parchment envelope
              ════════════════════════════════════════════════════════════════ */}
          {activeTab === "acceptance" && (
            <div className="flex flex-col items-center justify-center py-4">
              <AnimatePresence mode="wait">
                {envelopeStage !== "opened" ? (
                  <motion.div
                    key="envelope-3d"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    transition={{ duration: 0.5, ease: easeOut }}
                    className="w-full max-w-lg flex flex-col items-center"
                    style={{ perspective: "1200px" }}
                  >
                    <motion.div
                      animate={{ rotateY: envelopeStage === "back" ? 180 : 0 }}
                      transition={{ duration: 0.8, ease: easeOut }}
                      style={{ transformStyle: "preserve-3d" }}
                      className="relative w-full aspect-[1.55/1] cursor-pointer select-none group"
                      onClick={() => {
                        if (envelopeStage === "front") {
                          setEnvelopeStage("back");
                        } else if (envelopeStage === "back") {
                          setEnvelopeStage("opened");
                          openLetter("hogwarts-acceptance");
                        }
                      }}
                    >
                      {/* ── ENVELOPE FRONT ── */}
                      <div
                        style={{
                          backfaceVisibility: "hidden",
                          background:
                            "radial-gradient(ellipse at 30% 25%, #e8d4a8 0%, #d5bc89 40%, #c4a56e 70%, #a98c54 100%)",
                          boxShadow:
                            "inset 0 0 60px rgba(92, 62, 24, 0.4), inset 0 1px 0 rgba(255,245,220,0.3), 0 24px 60px rgba(0, 0, 0, 0.7), 0 4px 16px rgba(0,0,0,0.4)",
                        }}
                        className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-between text-[#2a3b2c] overflow-hidden rounded-sm"
                      >
                        {/* Paper fiber texture overlay */}
                        <div
                          className="absolute inset-0 opacity-[0.08] pointer-events-none"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='256' height='256' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
                            backgroundSize: "180px 180px",
                          }}
                        />
                        {/* Age stain spots */}
                        <div
                          className="absolute inset-0 pointer-events-none opacity-[0.12]"
                          style={{
                            background:
                              "radial-gradient(circle at 15% 80%, rgba(130,90,30,0.5) 0%, transparent 25%), " +
                              "radial-gradient(circle at 85% 15%, rgba(100,70,20,0.4) 0%, transparent 20%), " +
                              "radial-gradient(circle at 60% 90%, rgba(140,100,40,0.3) 0%, transparent 18%)",
                          }}
                        />
                        {/* Fold crease lines */}
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background:
                              "linear-gradient(to bottom, transparent 48.5%, rgba(92,62,24,0.08) 49%, rgba(92,62,24,0.12) 50%, rgba(92,62,24,0.08) 51%, transparent 51.5%)",
                          }}
                        />

                        {/* Postmark & priority */}
                        <div className="relative z-10 flex justify-between items-start">
                          <span className="text-[10px] font-cinzel tracking-[0.22em] uppercase text-[#4a3518]/70">
                            Owl Post &mdash; Priority
                          </span>
                          <div
                            className="w-12 h-12 rounded-full border border-[#4a3518]/30 flex flex-col items-center justify-center text-[8px] font-cinzel tracking-widest text-[#4a3518]/60 rotate-12"
                            style={{
                              boxShadow: "inset 0 0 8px rgba(74,53,24,0.15)",
                            }}
                          >
                            <span>HOGWARTS</span>
                            <span>001</span>
                          </div>
                        </div>

                        {/* Emerald-ink address */}
                        <div className="relative z-10 my-auto text-center space-y-1 font-garamond italic text-[#1e3528]">
                          <p className="text-xl sm:text-2xl font-semibold tracking-wide">
                            Miss Kanak Tiwari
                          </p>
                          <p className="text-sm sm:text-base opacity-90">
                            The Observatory Tower, Sector 7
                          </p>
                          <p className="text-xs sm:text-sm opacity-75">
                            Kanakverse, Beyond the Ordinary
                          </p>
                        </div>

                        <div className="relative z-10 text-center">
                          <span className="text-[10px] font-cinzel tracking-[0.25em] uppercase text-[#4a3518]/70 group-hover:text-[#4a3518] transition-colors">
                            Tap to flip envelope
                          </span>
                        </div>
                      </div>

                      {/* ── ENVELOPE BACK ── */}
                      <div
                        style={{
                          backfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                          background:
                            "radial-gradient(ellipse at 50% 40%, #e2cda0 0%, #cfb47f 50%, #b89b66 85%, #a08550 100%)",
                          boxShadow:
                            "inset 0 0 60px rgba(92, 62, 24, 0.42), inset 0 1px 0 rgba(255,245,220,0.25), 0 24px 60px rgba(0, 0, 0, 0.7), 0 4px 16px rgba(0,0,0,0.4)",
                        }}
                        className="absolute inset-0 flex flex-col items-center justify-end pb-6 overflow-hidden rounded-sm"
                      >
                        {/* Paper fiber texture */}
                        <div
                          className="absolute inset-0 opacity-[0.07] pointer-events-none"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='256' height='256' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
                            backgroundSize: "180px 180px",
                          }}
                        />

                        {/* Triangular flap with shadow */}
                        <svg
                          viewBox="0 0 400 160"
                          preserveAspectRatio="none"
                          className="absolute top-0 left-0 w-full h-[58%] pointer-events-none"
                        >
                          <defs>
                            <linearGradient id="flapGrad" x1="0.5" y1="0" x2="0.5" y2="1">
                              <stop offset="0%" stopColor="rgba(170,140,80,0.6)" />
                              <stop offset="100%" stopColor="rgba(150,120,60,0.35)" />
                            </linearGradient>
                          </defs>
                          <polygon
                            points="0,0 400,0 200,145"
                            fill="url(#flapGrad)"
                            stroke="rgba(92, 62, 24, 0.25)"
                            strokeWidth="1.5"
                          />
                          {/* Flap shadow line */}
                          <line x1="0" y1="0" x2="200" y2="145" stroke="rgba(60,40,15,0.12)" strokeWidth="2" />
                          <line x1="400" y1="0" x2="200" y2="145" stroke="rgba(60,40,15,0.12)" strokeWidth="2" />
                        </svg>

                        {/* Side fold lines */}
                        <svg
                          viewBox="0 0 400 260"
                          preserveAspectRatio="none"
                          className="absolute inset-0 w-full h-full pointer-events-none"
                        >
                          <line x1="0" y1="260" x2="170" y2="125" stroke="rgba(92, 62, 24, 0.15)" strokeWidth="1" />
                          <line x1="400" y1="260" x2="230" y2="125" stroke="rgba(92, 62, 24, 0.15)" strokeWidth="1" />
                        </svg>

                        {/* Wax Seal — realistic crimson with drips */}
                        <div className="relative z-10 mb-auto mt-[26%] group/seal">
                          {/* Drip tendrils */}
                          <div
                            className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-5 h-6 rounded-b-full"
                            style={{
                              background: "radial-gradient(circle at 50% 20%, #8a1515 0%, #5a0808 100%)",
                              opacity: 0.7,
                            }}
                          />
                          <div
                            className="absolute -bottom-2 left-[35%] w-3 h-4 rounded-b-full"
                            style={{
                              background: "radial-gradient(circle at 50% 20%, #7a1111 0%, #4a0707 100%)",
                              opacity: 0.5,
                            }}
                          />
                          <div
                            className="w-18 h-18 sm:w-22 sm:h-22 rounded-full flex items-center justify-center transition-transform duration-300 group-hover/seal:scale-105"
                            style={{
                              width: "5rem",
                              height: "5rem",
                              background:
                                "radial-gradient(circle at 32% 28%, #c82828 0%, #a82020 30%, #7a1111 65%, #4a0707 100%)",
                              boxShadow:
                                "0 8px 20px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.3), inset 0 2px 6px rgba(255,180,180,0.25), inset 0 -4px 8px rgba(30,0,0,0.65), inset 1px 1px 3px rgba(255,200,200,0.15)",
                            }}
                          >
                            {/* Inner ring with Hogwarts H */}
                            <div
                              className="w-14 h-14 rounded-full border border-[#d47a7a]/30 flex items-center justify-center"
                              style={{
                                boxShadow: "inset 0 1px 3px rgba(0,0,0,0.3), inset 0 -1px 2px rgba(255,150,150,0.1)",
                              }}
                            >
                              <span className="font-cinzel font-bold text-2xl text-[#e8c69e] drop-shadow-sm">
                                H
                              </span>
                            </div>
                          </div>
                        </div>

                        <span className="relative z-10 text-[10px] font-cinzel tracking-[0.25em] uppercase text-[#4a3518] group-hover:text-[#2a1a08] transition-colors">
                          Tap wax seal to break &amp; open
                        </span>
                      </div>
                    </motion.div>

                    {envelopeStage === "back" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEnvelopeStage("front");
                        }}
                        className="mt-5 text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4] hover:text-[#E8D8B9] transition-colors"
                      >
                        Flip Back to Front
                      </button>
                    )}
                  </motion.div>
                ) : (
                  /* ── OPENED LETTER — the raw image ── */
                  <motion.div
                    key="opened-letter"
                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.65, ease: easeOut }}
                    className="w-full max-w-2xl flex flex-col items-center"
                  >
                    {/* Raw Acceptance Letter (transparent PNG, no border/bg/mask) */}
                    <div className="relative w-full">
                      <Image
                        src="/images/hogwarts/acceptance-letter.png"
                        alt="Hogwarts Acceptance Letter to Miss Kanak Tiwari"
                        width={768}
                        height={1024}
                        className="w-full h-auto object-contain cursor-zoom-in"
                        onClick={() => setZoomImage("/images/hogwarts/acceptance-letter.png")}
                        priority
                        sizes="(max-width: 672px) 100vw, 672px"
                      />
                    </div>

                    <div className="mt-6 flex items-center space-x-4">
                      <button
                        onClick={() => setZoomImage("/images/hogwarts/acceptance-letter.png")}
                        className="px-5 py-2 border border-white/15 text-xs font-cinzel tracking-[0.15em] uppercase text-[#E8D8B9] hover:border-[#C8A96A] flex items-center space-x-2 transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                          <line x1="11" y1="8" x2="11" y2="14" />
                          <line x1="8" y1="11" x2="14" y2="11" />
                        </svg>
                        <span>Inspect Parchment</span>
                      </button>
                      <button
                        onClick={() => setEnvelopeStage("front")}
                        className="px-5 py-2 border border-white/10 text-xs font-cinzel tracking-[0.15em] uppercase text-[#9BA1B4] hover:text-white transition-colors"
                      >
                        Place Back in Envelope
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              TAB 2: SORTING CEREMONY
              ════════════════════════════════════════════════════════════════ */}
          {activeTab === "sorting" && (
            <div className="max-w-3xl mx-auto py-4 text-center">
              <AnimatePresence mode="wait">
                {isSorting ? (
                  <motion.div
                    key="deliberating"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.45, ease: easeOut }}
                    className="max-w-xl mx-auto space-y-6"
                  >
                    <motion.div
                      animate={{ y: [0, -7, 0], rotate: [-2, 2, -2] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                      className="relative w-44 h-40 mx-auto"
                    >
                      <Image
                        src="/images/hogwarts/sorting-hat.png"
                        alt="The Sorting Hat"
                        fill
                        className="object-contain"
                        sizes="176px"
                        priority
                      />
                    </motion.div>
                    <div className="editorial-card p-10 space-y-4">
                      <p className="text-[11px] uppercase tracking-[0.3em] text-[#C8A96A] font-cinzel">
                        The Sorting Hat Deliberates
                      </p>
                      <p className="text-xl sm:text-2xl font-garamond italic text-[#F4EFE6]">
                        &ldquo;Difficult. Very difficult. Plenty of courage, I see. Not a bad mind either...
                        Oh, yes&mdash;a rare wit, a quiet brilliance, and an endless curiosity...&rdquo;
                      </p>
                    </div>
                  </motion.div>
                ) : !state.sortingHatHouse || retakingQuiz ? (
                  <motion.div
                    key="quiz"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="max-w-2xl mx-auto space-y-6"
                  >
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                      className="relative w-40 h-36 mx-auto"
                    >
                      <Image
                        src="/images/hogwarts/sorting-hat.png"
                        alt="The Sorting Hat"
                        fill
                        className="object-contain"
                        sizes="160px"
                        priority
                      />
                    </motion.div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={quizIndex}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: 0.35, ease: easeOut }}
                        className="editorial-card p-8 sm:p-10"
                      >
                        <p className="text-[11px] uppercase tracking-[0.28em] text-[#C8A96A] font-cinzel mb-2">
                          Question {quizIndex + 1} of {sortingQuestions.length}
                        </p>
                        <h3 className="text-xl sm:text-2xl font-cinzel text-[#F4EFE6] mb-8 font-light">
                          {sortingQuestions[quizIndex].question}
                        </h3>

                        <div className="space-y-3 text-left">
                          {sortingQuestions[quizIndex].options.map((opt, i) => (
                            <button
                              key={i}
                              onClick={() => handleQuizAnswer(opt.weights)}
                              className="w-full p-4 border border-white/10 bg-[#0B0D17]/60 hover:border-[#C8A96A]/60 hover:bg-[#0B0D17]/80 text-xs sm:text-sm text-[#F4EFE6] transition-all flex items-center justify-between group"
                            >
                              <span className="font-garamond text-base">{opt.label}</span>
                              <span className="text-[#C8A96A] opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                                &rarr;
                              </span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  /* ── SORTING RESULT ── */
                  <motion.div
                    key={`result-${state.sortingHatHouse}`}
                    initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: easeOut }}
                    className="space-y-10"
                  >
                    {/* House Crest */}
                    <div className="relative w-44 h-52 mx-auto">
                      <Image
                        src={houseData[state.sortingHatHouse].image}
                        alt={`${state.sortingHatHouse} Crest`}
                        fill
                        className="object-contain"
                        sizes="176px"
                        priority
                      />
                    </div>

                    <div>
                      <h2 className="text-5xl sm:text-7xl font-harryp harryp-metallic tracking-[0.06em] leading-none py-1">
                        {state.sortingHatHouse}
                      </h2>
                      <p className="mt-3 text-sm sm:text-base text-[#9BA1B4] font-garamond italic max-w-lg mx-auto">
                        {houseData[state.sortingHatHouse].prefectNote}
                      </p>
                    </div>

                    {/* House attributes */}
                    <div className="grid grid-cols-3 gap-4 max-w-md mx-auto py-4 border-y border-white/10">
                      <div>
                        <span className="block text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4]">
                          Emblem
                        </span>
                        <span className="mt-1 block text-xs sm:text-sm font-cinzel text-[#F4EFE6]">
                          {houseData[state.sortingHatHouse].emblem}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4]">
                          Colours
                        </span>
                        <span className="mt-1 block text-xs sm:text-sm font-cinzel text-[#F4EFE6]">
                          {houseData[state.sortingHatHouse].colours}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-cinzel tracking-[0.2em] uppercase text-[#9BA1B4]">
                          House Ghost
                        </span>
                        <span className="mt-1 block text-xs sm:text-sm font-cinzel text-[#F4EFE6]">
                          {houseData[state.sortingHatHouse].ghost}
                        </span>
                      </div>
                    </div>

                    {/* Message from Zaid */}
                    <div className="max-w-xl mx-auto space-y-3">
                      <h3 className="text-sm font-cinzel tracking-[0.18em] uppercase text-[#E8D8B9]">
                        A Message from Zaid
                      </h3>
                      <p className="text-sm text-[#9BA1B4] font-garamond leading-relaxed">
                        Whether the Sorting Hat places you in {state.sortingHatHouse} or any of the four great houses,
                        every corridor of this universe was built to celebrate your brilliance, your kindness, and the magic you bring into every ordinary day.
                      </p>
                      <p className="font-caveat text-2xl text-[#E8D8B9] pt-1">
                        Zaid Mohammed
                      </p>
                    </div>

                    <EditorialQuoteBox
                      quote={houseData[state.sortingHatHouse].quote}
                      attribution="The Sorting Hat"
                    />

                    <div>
                      <button
                        onClick={handleRetakeQuiz}
                        className="px-6 py-2 border border-[#C8A96A]/45 text-[11px] font-cinzel tracking-[0.2em] uppercase text-[#E8D8B9] hover:bg-[#C8A96A] hover:text-[#0B0D17] transition-colors"
                      >
                        Retake Sorting Ceremony
                      </button>
                    </div>

                    {/* Four Crests */}
                    <div className="pt-6 border-t border-white/10">
                      <EditorialSectionHeader title="All Four Houses" accent="gold" />
                      <div className="grid grid-cols-4 gap-4 max-w-lg mx-auto">
                        {(["Gryffindor", "Ravenclaw", "Hufflepuff", "Slytherin"] as const).map((h) => (
                          <button
                            key={h}
                            onClick={() => setSortingHouse(h)}
                            className={`p-2 flex flex-col items-center transition-all ${
                              state.sortingHatHouse === h
                                ? "scale-110 opacity-100"
                                : "opacity-55 hover:opacity-100 hover:scale-105"
                            }`}
                          >
                            <div className="relative w-14 h-16 sm:w-16 sm:h-20">
                              <Image src={houseData[h].image} alt={h} fill className="object-contain" sizes="64px" />
                            </div>
                            <span className="text-[10px] font-cinzel tracking-[0.15em] uppercase text-[#F4EFE6] mt-2">
                              {h}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              TAB 3: THE DAILY PROPHET
              ════════════════════════════════════════════════════════════════ */}
          {activeTab === "prophet" && (
            <div className="flex flex-col items-center justify-center py-4">
              <div className="relative w-full max-w-2xl">
                <Image
                  src="/images/hogwarts/daily-prophet.png"
                  alt="The Daily Prophet — Happy Birthday Kanak Tiwari Edition"
                  width={693}
                  height={1024}
                  className="w-full h-auto object-contain cursor-zoom-in"
                  onClick={() => {
                    setZoomImage("/images/hogwarts/daily-prophet.png");
                    triggerEasterEgg("E07");
                  }}
                  priority
                  sizes="(max-width: 672px) 100vw, 672px"
                />
              </div>

              <div className="mt-6">
                <button
                  onClick={() => {
                    setZoomImage("/images/hogwarts/daily-prophet.png");
                    triggerEasterEgg("E07");
                  }}
                  className="px-5 py-2 border border-white/15 text-xs font-cinzel tracking-[0.18em] uppercase text-[#E8D8B9] hover:border-[#C8A96A] flex items-center space-x-2 transition-colors"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  <span>Inspect Full Edition</span>
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ── Fullscreen Lightbox ── */}
      <AnimatePresence>
        {zoomImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setZoomImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/92 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: easeOut }}
              className="relative max-w-4xl max-h-[92vh] w-full h-full flex items-center justify-center"
            >
              <Image src={zoomImage} alt="Enlarged View" fill className="object-contain" sizes="100vw" priority />
            </motion.div>
            <button
              onClick={() => setZoomImage(null)}
              className="absolute top-6 right-6 p-2 border border-white/20 text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
