"use client";

import { motion } from "framer-motion";
import { STORY_TITLE, STORY_SUBTITLE, STORY_LETTER } from "@/lib/data";
import HandwrittenText from "./HandwrittenText";

const polaroids = [
  { rotate: -6, top: "0%", left: "2%" },
  { rotate: 5, top: "8%", left: "70%" },
  { rotate: -3, top: "55%", left: "6%" },
];

export default function OurStory() {
  return (
    <section
      id="our-story"
      className="relative py-28 px-6 md:px-12 bg-lavender-100/40"
    >
      <div className="max-w-5xl mx-auto relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-hand text-2xl text-lavender-500 mb-1">
            {STORY_SUBTITLE}
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-lavender-900">
            {STORY_TITLE}
          </h2>
        </motion.div>

        <div className="relative">
          {/* Decorative scrapbook polaroids, hidden on small screens to keep focus on the letter */}
          <div className="hidden lg:block">
            {polaroids.map((p, i) => (
              <motion.div
                key={i}
                className="absolute bg-white p-3 pb-8 shadow-polaroid w-40"
                style={{ top: p.top, left: p.left, rotate: p.rotate }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
              >
                <div className="w-full aspect-square bg-gradient-to-br from-lavender-200 to-blush flex items-center justify-center text-lavender-500 text-xs font-hand text-center px-2">
                  a memory goes here
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="relative z-10 glass torn-edge mx-auto max-w-2xl rounded-lg px-8 py-12 md:px-14 md:py-16 shadow-glass paper-lines"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="absolute -top-4 left-8 text-3xl">💌</span>
            <HandwrittenText
              text={STORY_LETTER}
              className="font-hand text-xl md:text-2xl leading-relaxed text-lavender-900"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
