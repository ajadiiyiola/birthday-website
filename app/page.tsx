"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import MusicProvider from "@/components/MusicProvider";
import LoadingScreen from "@/components/LoadingScreen";
import SoundGate from "@/components/SoundGate";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import OurStory from "@/components/OurStory";
import EncouragingLetter from "@/components/EncouragingLetter";
import StickyNotes from "@/components/StickyNotes";
import MemoryGallery from "@/components/MemoryGallery";
import HiddenSurprise from "@/components/HiddenSurprise";
import FutureTimeline from "@/components/FutureTimeline";
import FinalLetter from "@/components/FinalLetter";

type Stage = "loading" | "gate" | "site";

export default function Home() {
  const [stage, setStage] = useState<Stage>("loading");

  return (
    <MusicProvider>
      <AnimatePresence mode="wait">
        {stage === "loading" && (
          <LoadingScreen key="loading" onDone={() => setStage("gate")} />
        )}
        {stage === "gate" && (
          <SoundGate key="gate" onBegin={() => setStage("site")} />
        )}
      </AnimatePresence>

      {stage === "site" && (
        <main className="relative bg-paper bg-paper-texture">
          <Navigation />
          <Hero />
          <OurStory />
          <EncouragingLetter />
          <StickyNotes />
          <MemoryGallery />
          <FutureTimeline />
          <HiddenSurprise />
          <FinalLetter />
        </main>
      )}
    </MusicProvider>
  );
}
