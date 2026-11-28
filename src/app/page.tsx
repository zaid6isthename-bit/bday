"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExperienceProvider, useExperience } from "@/store/ExperienceContext";
import { StarField } from "@/components/particles/StarField";
import { GlobalNavigation } from "@/components/navigation/GlobalNavigation";
import { SecretPortal } from "@/components/experiences/portal/SecretPortal";
import { UniverseAwakens } from "@/components/experiences/portal/UniverseAwakens";
import { CelestialObservatory } from "@/components/experiences/observatory/CelestialObservatory";
import { GreatHall } from "@/components/experiences/hogwarts/GreatHall";
import { SevenStars } from "@/components/experiences/seven-stars/SevenStars";
import { ReasonsArchive } from "@/components/experiences/reasons/ReasonsArchive";
import { MuseumOfKanak } from "@/components/experiences/museum/MuseumOfKanak";
import { RoomOfRequirement } from "@/components/experiences/requirement-room/RoomOfRequirement";
import { BirthdayCinema } from "@/components/experiences/cinema/BirthdayCinema";
import { FinalConstellation } from "@/components/experiences/finale/FinalConstellation";
import { CreatorAdminModal } from "@/components/modals/CreatorAdminModal";
import { WandCursor } from "@/components/ui/WandCursor";
import { PageAtmosphere } from "@/components/ui/PageAtmosphere";

const ExperienceContent: React.FC = () => {
  const { state, setWorld, toastMessage } = useExperience();
  const [bootupDone, setBootupDone] = useState(false);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === "kanakverse-bootup-done") {
        setBootupDone(true);
        setWorld("observatory");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [setWorld]);

  const renderActiveWorld = () => {
    switch (state.activeWorld) {
      case "portal":
        return <SecretPortal />;
      case "awakens":
        return <UniverseAwakens />;
      case "observatory":
        return <CelestialObservatory />;
      case "hogwarts":
        return <GreatHall />;
      case "seven-stars":
        return <SevenStars />;
      case "reasons":
      case "proposals":
        return <ReasonsArchive />;
      case "museum":
        return <MuseumOfKanak />;
      case "room-of-requirement":
        return <RoomOfRequirement />;
      case "cinema":
        return <BirthdayCinema />;
      case "finale":
        return <FinalConstellation />;
      default:
        return <CelestialObservatory />;
    }
  };

  return (
    <main className="relative min-h-screen bg-[#0B0D17] text-[#F4EFE6] selection:bg-[#9A78D5] selection:text-[#0B0D17]">
      <WandCursor />
      {/* Exact Three.js Forest & Patronus Bootup Sequence */}
      <AnimatePresence>
        {!bootupDone && (
          <motion.div
            key="kanakverse-bootup"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } }}
            className="fixed inset-0 z-[100] bg-[#02050a]"
          >
            <iframe
              src="/bootup.html"
              title="KANAKVERSE Bootup Animation"
              className="w-full h-full border-0 block"
              allow="autoplay"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Atmospheric Starfield with gentle parallax */}
      <StarField density="medium" speed={0.35} />

      {/* Faint Thematic Backdrop Matching Current Page Title */}
      <PageAtmosphere world={state.activeWorld} />

      {/* Editorial Top Navigation */}
      <GlobalNavigation />

      {/* Active World Experience with smooth cinematic cross-dissolve */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={state.activeWorld}
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderActiveWorld()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Creator Admin Mode Modal */}
      <CreatorAdminModal />

      {/* Subtle Editorial Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 border border-[#C8A96A]/45 bg-[#0E1120]/95 backdrop-blur-md text-xs font-cinzel tracking-wider text-[#F4EFE6] shadow-2xl"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default function Home() {
  return (
    <ExperienceProvider>
      <ExperienceContent />
    </ExperienceProvider>
  );
}
