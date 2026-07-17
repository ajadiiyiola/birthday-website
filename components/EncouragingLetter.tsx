"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ENCOURAGING_LETTER } from "@/lib/data";
import HandwrittenText from "./HandwrittenText";

export default function EncouragingLetter() {
  const [open, setOpen] = useState(false);

  return (
    <section
      id="letters"
      className="relative py-28 px-6 flex flex-col items-center justify-center"
    >
      <motion.h2
        className="font-display text-3xl md:text-4xl font-bold text-lavender-900 mb-4 text-center"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        A Letter, Just Because
      </motion.h2>
      <motion.p
        className="font-hand text-lavender-600 text-lg mb-10 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        tap the envelope to open it
      </motion.p>

      <div className="relative w-full max-w-xl min-h-[22rem] flex items-start justify-center">
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.button
              key="envelope"
              onClick={() => setOpen(true)}
              aria-label="Open the letter"
              className="relative w-72 h-48 md:w-80 md:h-52 mx-auto"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05, y: -10 }}
              whileHover={{ scale: 1.03, y: -4 }}
              transition={{ duration: 0.5 }}
            >
              <div className="absolute inset-0 rounded-md bg-lavender-200 shadow-polaroid" />
              <div
                className="absolute inset-0 rounded-md"
                style={{
                  background:
                    "linear-gradient(135deg, #E6D9F5 0%, #F7D9E3 100%)",
                  clipPath:
                    "polygon(0 0, 50% 45%, 100% 0, 100% 100%, 0 100%)",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl animate-glowPulse rounded-full p-3">
                  💜
                </span>
              </div>
              <p className="absolute -bottom-9 left-0 right-0 text-center font-hand text-lavender-600 text-lg">
                click me
              </p>
            </motion.button>
          ) : (
            <motion.div
              key="letter"
              className="glass rounded-lg torn-edge px-8 py-10 md:px-12 md:py-14 shadow-glass max-w-xl paper-lines"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <HandwrittenText
                text={ENCOURAGING_LETTER}
                className="font-hand text-xl md:text-2xl leading-relaxed text-lavender-900"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
