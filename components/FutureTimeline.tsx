"use client";

import { motion } from "framer-motion";
import { FUTURE_TIMELINE } from "@/lib/data";

export default function FutureTimeline() {
  return (
    <section
      id="together"
      className="relative py-28 px-6 bg-lavender-100/40 overflow-hidden"
    >
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="font-hand text-2xl text-lavender-500 mb-1">
          what's next
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-lavender-900">
          Everything We'll Still Do Together
        </h2>
      </motion.div>

      <div className="max-w-3xl mx-auto relative">
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-lavender-300 md:-translate-x-1/2" />

        <div className="flex flex-col gap-14">
          {FUTURE_TIMELINE.map((item, i) => {
            const leftSide = i % 2 === 0;
            return (
              <motion.div
                key={item.label}
                className={`relative flex items-center ${
                  leftSide ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: leftSide ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
              >
                <div className="pl-16 md:pl-0 md:w-1/2 md:px-10">
                  <div
                    className={`glass rounded-2xl p-5 shadow-glass ${
                      leftSide ? "md:text-right" : "md:text-left"
                    }`}
                  >
                    <p className="font-display text-lg font-semibold text-lavender-900">
                      {item.icon} {item.label}
                    </p>
                    <p className="font-hand text-lavender-600 text-lg mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-lavender-500 border-4 border-lavender-100 animate-glowPulse" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
