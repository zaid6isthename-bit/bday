"use client";

import React, { useState } from "react";
import { useExperience } from "@/store/ExperienceContext";
import { ShieldAlert, X, Save, RefreshCw } from "lucide-react";

export const CreatorAdminModal: React.FC = () => {
  const { state, reasons, updateReason, toggleAdminMode, resetProgress } = useExperience();
  const [selectedId, setSelectedId] = useState<number>(1);
  const [editMessage, setEditMessage] = useState("");
  const [editTitle, setEditTitle] = useState("");

  if (!state.adminMode) return null;

  const currentReason = reasons.find((r) => r.id === selectedId);
  const placeholderCount = reasons.filter((r) =>
    r.message.includes("[ADD A SPECIFIC")
  ).length;

  const handleSelectReason = (id: number) => {
    setSelectedId(id);
    const target = reasons.find((r) => r.id === id);
    if (target) {
      setEditMessage(target.message);
      setEditTitle(target.title);
    }
  };

  const handleSave = () => {
    if (currentReason) {
      updateReason(
        selectedId,
        editMessage || currentReason.message,
        editTitle || currentReason.title
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel p-6 sm:p-8 border border-[#C8A96A]/60 shadow-2xl text-xs">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-[#C8A96A]/30">
          <div className="flex items-center space-x-2 text-[#E8D8B9] font-cinzel text-sm">
            <ShieldAlert className="w-4 h-4 text-[#C8A96A]" />
            <span>KANAKVERSE — CREATOR ARCHIVE EDITOR (ZAID)</span>
          </div>
          <button
            onClick={toggleAdminMode}
            className="p-1 text-[#A6A0B5] hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2 my-4">
          <div className="p-3 bg-white/5 border border-white/10 text-center">
            <p className="text-sm font-bold text-[#E8D8B9]">{reasons.length}</p>
            <span className="text-[10px] text-[#A6A0B5]">Total Reasons</span>
          </div>
          <div className="p-3 bg-white/5 border border-white/10 text-center">
            <p className="text-sm font-bold text-emerald-400">
              {state.discoveredReasonIds.length}
            </p>
            <span className="text-[10px] text-[#A6A0B5]">Opened by Kanak</span>
          </div>
          <div className="p-3 bg-white/5 border border-white/10 text-center">
            <p className="text-sm font-bold text-[#DCAFCB]">{placeholderCount}</p>
            <span className="text-[10px] text-[#A6A0B5]">Editable Placeholders</span>
          </div>
          <div className="p-3 bg-white/5 border border-white/10 text-center">
            <p className="text-sm font-bold text-purple-300">
              {state.discoveredEasterEggIds.length}
            </p>
            <span className="text-[10px] text-[#A6A0B5]">Secrets Found</span>
          </div>
        </div>

        {/* Edit Reason Panel */}
        <div className="space-y-3 mt-4">
          <div className="flex items-center space-x-2">
            <label className="text-[#A6A0B5]">Select Reason #:</label>
            <select
              value={selectedId}
              onChange={(e) => handleSelectReason(Number(e.target.value))}
              className="flex-1 bg-[#100D1D] border border-white/20 px-2 py-1.5 text-white"
            >
              {reasons.map((r) => (
                <option key={r.id} value={r.id}>
                  #{String(r.id).padStart(2, "0")} - {r.title}
                  {r.message.includes("[ADD A SPECIFIC") ? " [Placeholder]" : ""}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[#A6A0B5] mb-1">Title:</label>
            <input
              type="text"
              value={editTitle || currentReason?.title || ""}
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full bg-[#100D1D] border border-white/20 px-3 py-1.5 text-white"
            />
          </div>

          <div>
            <label className="block text-[#A6A0B5] mb-1">Personal Message:</label>
            <textarea
              rows={5}
              value={editMessage || currentReason?.message || ""}
              onChange={(e) => setEditMessage(e.target.value)}
              className="w-full bg-[#100D1D] border border-white/20 px-3 py-1.5 text-white"
            />
          </div>

          <div className="flex justify-end items-center pt-2">
            <button
              onClick={handleSave}
              className="px-5 py-2 bg-[#C8A96A] text-[#100D1D] font-cinzel tracking-wider uppercase font-bold flex items-center space-x-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Reason</span>
            </button>
          </div>
        </div>

        {/* Global Reset */}
        <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center text-[10px] text-[#A6A0B5]">
          <span>Shortcut: Ctrl + Shift + Z toggles this editor.</span>
          <button
            onClick={resetProgress}
            className="text-red-400 hover:text-red-300 flex items-center space-x-1"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset Local Progress</span>
          </button>
        </div>
      </div>
    </div>
  );
};
