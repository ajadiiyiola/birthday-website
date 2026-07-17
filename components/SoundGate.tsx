"use client";

import { motion } from "framer-motion";
import { useMusic } from "./MusicProvider";
import FloatingDecor from "./FloatingDecor";
import { NAME_FULL } from "@/lib/data";

export default function SoundGate({ onBegin }: { onBegin: () => void }) {
  const { begin } = useMusic();

  const handleClick = () => {
    begin();
    onBegin();
  };

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-lavender-50 text-ink px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.7 }}
    >
      <FloatingDecor count={12} />

      <motion.span
        className="text-4xl mb-4"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🎧
      </motion.span>

      <motion.h2
        className="font-display text-xl md:text-3xl font-semibold max-w-md leading-snug"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        This experience is best enjoyed with sound.
      </motion.h2>

      <motion.p
        className="font-hand text-lavender-700 text-lg mt-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.7 }}
      >
        a little something for {NAME_FULL.split(" ")[0]}
      </motion.p>

      <motion.button
        onClick={handleClick}
        className="mt-10 px-8 py-4 rounded-full glass shadow-glass border border-lavender-300 font-body font-medium tracking-wide text-lavender-800 hover:text-white hover:bg-lavender-500 transition-colors duration-300"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        Begin the Journey ✨
      </motion.button>
    </motion.div>
  );
}
