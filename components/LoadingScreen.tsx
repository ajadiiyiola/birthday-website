"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAME_FULL } from "@/lib/data";
import FloatingDecor from "./FloatingDecor";

export default function LoadingScreen({
  onDone,
}: {
  onDone: () => void;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + (100 - p) * 0.09 + 0.6;
        if (next >= 100) {
          clearInterval(interval);
          window.setTimeout(onDone, 500);
          return 100;
        }
        return next;
      });
    }, 90);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-lavender-900 via-lavender-700 to-lavender-500 text-paper"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <FloatingDecor count={18} />

      <motion.p
        className="font-hand text-3xl md:text-4xl text-blush mb-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Happy Birthday
      </motion.p>

      <motion.h1
        className="font-display text-2xl md:text-4xl font-bold text-center px-6 leading-snug text-shadow-glow"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {NAME_FULL} <span className="text-blush">❤️</span>
      </motion.h1>

      <motion.p
        className="mt-6 text-sm md:text-base tracking-[0.3em] uppercase text-lavender-200"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        Loading your surprise…
      </motion.p>

      <div className="mt-8 w-56 md:w-72 h-2 rounded-full bg-white/15 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blush via-gold-300 to-lavender-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-3 text-xs text-lavender-200 tracking-widest">
        {Math.floor(progress)}%
      </p>

      <AnimatePresence>
        {[...Array(3)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-blush/70 text-2xl"
            style={{ left: `${30 + i * 20}%`, top: "70%" }}
            animate={{ y: [-10, -60], opacity: [0, 1, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.9,
              ease: "easeOut",
            }}
          >
            ♥
          </motion.span>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
