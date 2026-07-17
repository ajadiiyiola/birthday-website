"use client";

import { motion } from "framer-motion";
import { THINGS_I_LOVE } from "@/lib/data";

const bgClasses = [
  "bg-lavender-200",
  "bg-blush",
  "bg-gold-200",
  "bg-lavender-100",
  "bg-blush/80",
];

export default function StickyNotes() {
  return (
    <section id="you" className="relative py-28 px-6">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="font-display text-3xl md:text-5xl font-bold text-lavender-900">
          Things I Love About You
        </h2>
      </motion.div>

      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 place-items-center">
        {THINGS_I_LOVE.map((note, i) => (
          <motion.div
            key={note.text}
            className={`${
              bgClasses[i % bgClasses.length]
            } w-36 h-36 md:w-44 md:h-44 p-4 flex items-center justify-center text-center shadow-polaroid cursor-default`}
            style={{ rotate: note.rotate }}
            initial={{ opacity: 0, y: 24, scale: 0.85 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{
              scale: 1.08,
              rotate: 0,
              transition: { duration: 0.25 },
            }}
          >
            <p className="font-hand text-lg md:text-xl text-lavender-900 leading-snug">
              {note.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
