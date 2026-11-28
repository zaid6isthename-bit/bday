"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

interface PageAtmosphereProps {
  world: string;
}

const WORLD_BACKGROUNDS: Record<string, { src: string; alt: string }> = {
  observatory: {
    src: "/images/backgrounds/observatory.jpg",
    alt: "Celestial Observatory low-poly backdrop",
  },
  hogwarts: {
    src: "/images/backgrounds/hogwarts.jpg",
    alt: "Great Hall low-poly backdrop",
  },
  "seven-stars": {
    src: "/images/backgrounds/seven-stars.jpg",
    alt: "Seven Stars constellation low-poly backdrop",
  },
  reasons: {
    src: "/images/backgrounds/reasons.jpg",
    alt: "100 Little Reasons low-poly backdrop",
  },
  museum: {
    src: "/images/backgrounds/museum.jpg",
    alt: "Museum of Kanak low-poly backdrop",
  },
  "room-of-requirement": {
    src: "/images/backgrounds/room-of-requirement.jpg",
    alt: "Room of Requirement low-poly backdrop",
  },
  cinema: {
    src: "/images/backgrounds/cinema.jpg",
    alt: "Birthday Cinema low-poly backdrop",
  },
  finale: {
    src: "/images/backgrounds/finale.jpg",
    alt: "Final Constellation low-poly backdrop",
  },
};

export const PageAtmosphere: React.FC<PageAtmosphereProps> = ({ world }) => {
  const bg = WORLD_BACKGROUNDS[world];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[2] pointer-events-none overflow-hidden select-none"
    >
      <AnimatePresence mode="wait">
        {bg && (
          <motion.div
            key={world}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-full"
          >
            <Image
              src={bg.src}
              alt={bg.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-[0.20] mix-blend-screen"
            />
            {/* Soft dark vignette so foreground typography stays razor-sharp */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 45%, transparent 35%, rgba(11, 13, 23, 0.72) 100%)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
