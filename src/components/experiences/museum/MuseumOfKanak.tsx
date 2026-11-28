"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X } from "lucide-react";
import { useExperience } from "@/store/ExperienceContext";
import { EditorialSectionHeader } from "@/components/ui/Ornaments";
import { Memory } from "@/types";

export const MuseumOfKanak: React.FC = () => {
  const { appreciations, memories, state, toggleAppreciationFavourite } = useExperience();
  const [activeTab, setActiveTab] = useState<"appreciations" | "gallery" | "constellation">("appreciations");
  const [selectedAppreciation, setSelectedAppreciation] = useState<any | null>(null);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const personalityTraits = [
    { numeral: "I", title: "Her Intellect", desc: "A fascinating mind that questions everything and weaves poetry into logic." },
    { numeral: "II", title: "Her Humour", desc: "A chaotic wit that makes ordinary days feel like comedy specials." },
    { numeral: "III", title: "Her Tenderness", desc: "A soft, empathetic heart that protects and heals the people she loves." },
    { numeral: "IV", title: "Her Ambition", desc: "An unstoppable drive to master her craft and build an extraordinary future." },
    { numeral: "V", title: "Her Individuality", desc: "Completely genuine, never trying to fit into anyone else's mold." },
    { numeral: "VI", title: "Her Loyalty", desc: "Fierce, unwavering, and the safest harbor in a noisy world." },
  ];

  return (
    <div className="relative min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <p className="text-[11px] font-cinzel tracking-[0.3em] uppercase text-[#C8A96A] mb-2">
          The Curated Exhibition
        </p>
        <h1 className="text-3xl sm:text-5xl font-light font-cinzel text-[#F4EFE6] tracking-[0.1em]">
          THE MUSEUM OF KANAK
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#9BA1B4] font-garamond italic max-w-xl mx-auto">
          &ldquo;A museum of a girl who doesn&apos;t realise how extraordinary she is.&rdquo;
        </p>

        {/* Sub-nav */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8 border-b border-white/10 pb-3">
          {[
            { id: "appreciations", label: "100 Appreciation Notes" },
            { id: "gallery", label: "Memory Gallery" },
            { id: "constellation", label: "Personality Constellation" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`relative pb-2 text-xs font-cinzel tracking-[0.2em] uppercase transition-colors ${
                activeTab === tab.id
                  ? "text-[#E8D8B9]"
                  : "text-[#9BA1B4] hover:text-[#F4EFE6]"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C8A96A]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: 100 APPRECIATION NOTES */}
      {activeTab === "appreciations" && (
        <div>
          <div className="flex justify-between items-center mb-6 text-[11px] font-cinzel tracking-[0.18em] uppercase text-[#9BA1B4]">
            <span>100 Reasons Why Kanak is Adored</span>
            <span>Favourites: {state.favouriteAppreciations.length}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {appreciations.map((note) => {
              const isFav = state.favouriteAppreciations.includes(note.id);

              return (
                <div
                  key={note.id}
                  onClick={() => setSelectedAppreciation(note)}
                  className="editorial-card editorial-card-hover p-5 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-[10px] font-space text-[#C8A96A]">
                        NO. {String(note.id).padStart(3, "0")}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleAppreciationFavourite(note.id);
                        }}
                        className={`text-xs transition-colors ${
                          isFav ? "text-[#DCAFCB]" : "text-[#9BA1B4]/40 hover:text-[#DCAFCB]"
                        }`}
                        title="Save to Favourites"
                      >
                        {isFav ? "♥" : "♡"}
                      </button>
                    </div>

                    <h4 className="text-sm font-cinzel text-[#F4EFE6]">
                      {note.title}
                    </h4>
                    <p className="mt-2 text-xs text-[#9BA1B4] font-garamond italic line-clamp-2">
                      &ldquo;{note.reason}&rdquo;
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-cinzel tracking-[0.15em] uppercase text-[#9BA1B4]">
                    <span>{note.category}</span>
                    <span className="text-[#E8D8B9]">Read</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: MEMORY GALLERY */}
      {activeTab === "gallery" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {memories.map((mem) => (
            <div
              key={mem.id}
              onClick={() => setSelectedMemory(mem)}
              className="editorial-card editorial-card-hover p-5 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="relative aspect-[4/5] w-full bg-[#0B0D17]/80 border border-white/10 overflow-hidden mb-4">
                  {mem.image ? (
                    <Image
                      src={mem.image}
                      alt={mem.title}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#9BA1B4]">
                      <span className="text-xs font-garamond italic">
                        {mem.locationLabel || "Memory Vault"}
                      </span>
                    </div>
                  )}
                </div>
                <span className="text-[10px] text-[#C8A96A] font-cinzel tracking-[0.2em] uppercase">
                  {mem.date}
                </span>
                <h3 className="text-lg font-cinzel text-[#F4EFE6] mt-1 group-hover:text-[#E8D8B9] transition-colors">
                  {mem.title}
                </h3>
                <p className="mt-2 text-xs text-[#9BA1B4] font-garamond leading-relaxed">
                  {mem.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-cinzel tracking-[0.16em] uppercase text-[#9BA1B4]">
                <span>{mem.locationLabel || "Memory Vault"}</span>
                <span className="text-[#E8D8B9]">View &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Memory Photo Lightbox */}
      {mounted &&
        createPortal(
          selectedMemory && (
            <div
              onClick={() => setSelectedMemory(null)}
              className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl border border-[#C8A96A]/45 bg-[#0E1120] p-5 sm:p-7 text-[#F4EFE6]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedMemory(null)}
                  aria-label="Close memory"
                  className="absolute top-4 right-4 z-10 p-1.5 text-[#9BA1B4] hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {selectedMemory.image && (
                  <div className="relative w-full h-[58vh] bg-[#070912] border border-white/10 mb-5">
                    <Image
                      src={selectedMemory.image}
                      alt={selectedMemory.title}
                      fill
                      className="object-contain"
                      sizes="(max-width: 672px) 100vw, 672px"
                      priority
                    />
                  </div>
                )}

                <span className="text-[10px] font-cinzel tracking-[0.22em] uppercase text-[#C8A96A]">
                  {selectedMemory.date} &middot; {selectedMemory.locationLabel}
                </span>
                <h3 className="mt-1 text-2xl font-cinzel text-[#E8D8B9]">
                  {selectedMemory.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base font-garamond italic text-[#F4EFE6]/90">
                  {selectedMemory.description}
                </p>
              </div>
            </div>
          ),
          document.body
        )}

      {/* TAB 3: PERSONALITY CONSTELLATION */}
      {activeTab === "constellation" && (
        <div>
          <EditorialSectionHeader title="Who You Are" accent="lavender" />
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {personalityTraits.map((t, idx) => (
              <div key={idx} className="editorial-card p-6 text-center">
                <div className="font-cinzel text-lg text-[#C8A96A] mb-2">{t.numeral}</div>
                <h3 className="text-base font-cinzel text-[#F4EFE6] mb-2">{t.title}</h3>
                <p className="text-xs text-[#9BA1B4] font-garamond leading-relaxed">
                  {t.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Selected Appreciation Modal (portaled to document.body) */}
      {mounted &&
        createPortal(
          selectedAppreciation && (
            <div
              onClick={() => setSelectedAppreciation(null)}
              className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg editorial-card p-8 border border-[#C8A96A]/50 shadow-2xl text-center"
              >
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#C8A96A] font-cinzel">
                  Appreciation #{selectedAppreciation.id}
                </span>
                <h3 className="text-2xl font-cinzel text-[#F4EFE6] mt-2 mb-4">
                  {selectedAppreciation.title}
                </h3>
                <p className="text-base text-[#F4EFE6] font-garamond italic leading-relaxed p-5 border border-white/10 bg-[#0B0D17]/70">
                  &ldquo;{selectedAppreciation.reason}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedAppreciation(null)}
                  className="mt-6 px-6 py-2 border border-[#C8A96A]/60 text-[#E8D8B9] font-cinzel text-[11px] tracking-[0.2em] uppercase hover:bg-[#C8A96A] hover:text-[#0B0D17] transition-colors"
                >
                  Close Note
                </button>
              </div>
            </div>
          ),
          document.body
        )}
    </div>
  );
};
