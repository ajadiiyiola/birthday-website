"use client";

import { motion } from "framer-motion";
import { FINAL_LETTER, NAME_FULL } from "@/lib/data";
import HandwrittenText from "./HandwrittenText";
import VoiceNotePlayer from "./VoiceNotePlayer";
import FloatingDecor from "./FloatingDecor";

export default function FinalLetter() {
  return (
    <section className="relative py-28 px-6 bg-gradient-to-b from-transparent to-lavender-200/40 overflow-hidden">
      <FloatingDecor count={10} />

      <div className="max-w-2xl mx-auto mb-20">
        <VoiceNotePlayer />
      </div>

      <motion.div
        className="glass torn-edge max-w-2xl mx-auto rounded-lg px-8 py-14 md:px-14 md:py-16 shadow-glass paper-lines text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <HandwrittenText
          text={FINAL_LETTER}
          className="font-hand text-xl md:text-2xl leading-relaxed text-lavender-900 text-center"
        />

        <div className="mt-10 pt-8 border-t border-lavender-300/50">
          <p className="font-hand text-2xl text-lavender-600 mb-2">
            Happy Birthday
          </p>
          <p className="font-display text-2xl md:text-3xl font-bold text-lavender-900">
            {NAME_FULL} ❤️
          </p>
          <p className="font-hand text-xl text-lavender-500 mt-4">
            Forever my best friend.
          </p>
        </div>
      </motion.div>

      <motion.p
        className="text-center font-hand text-lavender-400 text-sm mt-14"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        made with 🤍 — a little scrapbook, just for you
      </motion.p>
    </section>
  );
}
