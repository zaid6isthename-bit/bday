"use client";

import React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  accent?: "gold" | "lavender" | "ivory";
}

export const EditorialSectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  accent = "ivory",
}) => {
  const lineColor =
    accent === "gold"
      ? "via-[#C8A96A]/50"
      : accent === "lavender"
      ? "via-[#9A78D5]/50"
      : "via-white/30";

  const diamondColor =
    accent === "gold"
      ? "text-[#C8A96A]"
      : accent === "lavender"
      ? "text-[#9A78D5]"
      : "text-[#F4EFE6]/60";

  return (
    <div className="text-center mb-10">
      <div className="flex items-center justify-center gap-4 max-w-2xl mx-auto">
        <div className={`h-px flex-1 bg-gradient-to-r from-transparent ${lineColor}`} />
        <span className={`text-[10px] ${diamondColor}`}>◇</span>
        <h2 className="text-sm sm:text-base font-cinzel tracking-[0.28em] uppercase text-[#F4EFE6] font-medium">
          {title}
        </h2>
        <span className={`text-[10px] ${diamondColor}`}>◇</span>
        <div className={`h-px flex-1 bg-gradient-to-l from-transparent ${lineColor}`} />
      </div>
      {subtitle && (
        <p className="mt-2.5 text-xs sm:text-sm text-[#9BA1B4] font-garamond italic max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export const SkylineSilhouette: React.FC<{ variant?: "castle" | "hills"; className?: string }> = ({
  variant = "castle",
  className = "",
}) => {
  if (variant === "hills") {
    return (
      <div className={`w-full overflow-hidden pointer-events-none select-none ${className}`}>
        <svg
          viewBox="0 0 1440 70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 sm:h-14 preserve-3d"
          preserveAspectRatio="none"
        >
          <path
            d="M0 70V42C120 34 210 52 360 44C510 36 620 18 760 28C900 38 1030 56 1180 40C1300 28 1380 35 1440 44V70H0Z"
            fill="currentColor"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className={`w-full overflow-hidden pointer-events-none select-none ${className}`}>
      <svg
        viewBox="0 0 1440 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-12 sm:h-16"
        preserveAspectRatio="none"
      >
        <path
          d="M0 90V68L90 64L140 68L220 58L260 64L340 56L380 62L450 58L470 36L482 14L494 36L505 56L535 54L545 28L555 54L590 58L610 22L622 4L634 22L648 56L690 60L720 42L735 60L810 64L900 58L980 66L1080 54L1160 62L1260 52L1340 64L1440 58V90H0Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
};

export const EditorialQuoteBox: React.FC<{ quote: string; attribution: string }> = ({
  quote,
  attribution,
}) => {
  return (
    <div className="relative max-w-xl mx-auto my-8 px-8 py-9 border border-white/15 bg-[#0E1120]/70 text-center">
      {/* Centered top quote mark breaking the border */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 bg-[#0B0D17] text-[#9BA1B4] font-garamond text-3xl leading-none">
        &ldquo;
      </div>
      {/* Subtle corner ticks */}
      <span className="absolute top-1.5 left-1.5 w-2 h-2 border-t border-l border-[#C8A96A]/40" />
      <span className="absolute top-1.5 right-1.5 w-2 h-2 border-t border-r border-[#C8A96A]/40" />
      <span className="absolute bottom-1.5 left-1.5 w-2 h-2 border-b border-l border-[#C8A96A]/40" />
      <span className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r border-[#C8A96A]/40" />

      <p className="text-base sm:text-lg font-garamond italic text-[#F4EFE6] leading-relaxed">
        {quote}
      </p>
      <p className="mt-4 text-[11px] font-cinzel tracking-[0.22em] uppercase text-[#9BA1B4]">
        {attribution}
      </p>
    </div>
  );
};

/* Crisp minimal SVG emblems replacing generic emojis */
export const CelestialGlyph: React.FC<{
  type: "observatory" | "hogwarts" | "stars" | "reasons" | "museum" | "room" | "cinema" | "finale";
  className?: string;
}> = ({ type, className = "w-6 h-6" }) => {
  switch (type) {
    case "observatory":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className={className}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v2M12 21v2M1 12h2M21 12h2" />
        </svg>
      );
    case "hogwarts":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className={className}>
          <path d="M12 2L14.5 8.5L21 9L16 13.5L17.5 20L12 16.5L6.5 20L8 13.5L3 9L9.5 8.5L12 2Z" />
        </svg>
      );
    case "stars":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className={className}>
          <circle cx="12" cy="5" r="1.5" />
          <circle cx="6" cy="10" r="1.5" />
          <circle cx="18" cy="10" r="1.5" />
          <circle cx="8" cy="18" r="1.5" />
          <circle cx="16" cy="18" r="1.5" />
          <path d="M12 6.5L7 9.5M12 6.5L17 9.5M6.5 11.5L8 16.5M17.5 11.5L16 16.5M9.5 18h5" strokeOpacity="0.5" />
        </svg>
      );
    case "reasons":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className={className}>
          <rect x="4" y="6" width="16" height="12" rx="1" />
          <path d="M4 7l8 6 8-6" />
        </svg>
      );
    case "museum":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className={className}>
          <path d="M3 9L12 4L21 9" />
          <path d="M5 10v8M9 10v8M15 10v8M19 10v8" />
          <path d="M3 19h18" />
        </svg>
      );
    case "room":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className={className}>
          <circle cx="9" cy="9" r="4" />
          <path d="M12 12L20 20M17 17l2-2M15 19l2-2" />
        </svg>
      );
    case "cinema":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className={className}>
          <rect x="3" y="5" width="18" height="14" rx="1.5" />
          <path d="M10 9.5L15 12L10 14.5V9.5Z" />
        </svg>
      );
    case "finale":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className={className}>
          <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z" />
        </svg>
      );
  }
};
