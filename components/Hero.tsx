"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { NAME_FULL, HERO_PORTRAIT_SRC } from "@/lib/data";
import FloatingDecor from "./FloatingDecor";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-20 overflow-hidden"
    >
      <FloatingDecor count={16} />

      <motion.div
        className="absolute top-16 left-6 md:left-16 w-2 h-16 washi-tape rotate-12 rounded-sm hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      />
      <motion.div
        className="absolute bottom-24 right-8 md:right-20 w-2 h-16 washi-tape -rotate-12 rounded-sm hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
        animate={{ opacity: 1, scale: 1, rotate: -3 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative bg-white p-4 pb-16 rounded-sm shadow-polaroid mb-10 w-64 md:w-80"
      >
        <div className="relative w-full aspect-[4/5] bg-lavender-100 overflow-hidden rounded-sm">
          <Image
            src={HERO_PORTRAIT_SRC}
            alt={NAME_FULL}
            fill
            sizes="320px"
            className="object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-lavender-400 text-sm font-hand pointer-events-none">
            add her favorite portrait here
          </div>
        </div>
        <p className="absolute bottom-4 left-0 right-0 text-center font-hand text-lavender-700 text-xl">
          my favorite person ♥
        </p>
      </motion.div>

      <motion.p
        className="font-hand text-2xl md:text-3xl text-lavender-600 mb-1"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Happy Birthday
      </motion.p>

      <motion.h1
        className="font-display font-bold text-3xl sm:text-4xl md:text-6xl text-center text-lavender-900 leading-tight max-w-3xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.15 }}
      >
        {NAME_FULL} <span className="text-blush">🥹❤️</span>
      </motion.h1>

      <motion.p
        className="mt-6 font-hand text-xl md:text-2xl text-lavender-700 bg-lavender-100/70 px-6 py-2 rounded-full"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        Made with love, just for you.
      </motion.p>

      <motion.div
        className="absolute bottom-8 flex flex-col items-center text-lavender-500"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs tracking-widest uppercase mb-1">
          scroll for more
        </span>
        <span>↓</span>
      </motion.div>
    </section>
  );
}
