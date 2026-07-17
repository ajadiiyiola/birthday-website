"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { BABY_IMAGES } from "@/lib/data";

const ROTATIONS = [-6, 4, -3, 5, -5, 3, -4, 6];

export default function HiddenSurprise() {
  const [phase, setPhase] = useState<"idle" | "bursting" | "revealed">(
    "idle"
  );

  const fireConfetti = () => {
    const colors = ["#B784E0", "#F7D9E3", "#D4AF7A", "#FDF9F3"];
    const duration = 2600;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();

    confetti({
      particleCount: 140,
      spread: 110,
      origin: { y: 0.4 },
      colors,
    });
  };

  const handleClick = () => {
    setPhase("bursting");
    fireConfetti();
    window.setTimeout(() => setPhase("revealed"), 1400);
  };

  const showOverlay = phase === "bursting" || phase === "revealed";

  return (
    <section
      id="surprise"
      className="relative py-32 px-6 flex flex-col items-center justify-center overflow-hidden"
    >
      {showOverlay && (
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, rgba(247,217,227,0.5) 0%, rgba(230,217,245,0.22) 45%, transparent 75%)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        />
      )}

      {showOverlay &&
        [...Array(12)].map((_, i) => (
          <motion.span
            key={i}
            className="pointer-events-none absolute text-blush text-2xl"
            style={{ left: `${6 + i * 8}%`, bottom: "-2rem" }}
            animate={{ y: [-10, -700], opacity: [0, 1, 0] }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              delay: i * 0.25,
              ease: "easeOut",
            }}
          >
            ♥
          </motion.span>
        ))}

      <AnimatePresence mode="wait">
        {phase === "idle" && (
          <motion.button
            key="button"
            onClick={handleClick}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative z-10 px-8 py-5 rounded-full bg-lavender-500 text-white font-hand text-2xl shadow-glass animate-glowPulse"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
          >
            Click Me 🥹
          </motion.button>
        )}

        {phase === "bursting" && (
          <motion.h2
            key="flash"
            className="relative z-20 font-display text-3xl md:text-5xl font-bold text-center text-lavender-900 text-shadow-glow px-6"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.7 }}
          >
            You&apos;ve always been beautiful. 🤍
          </motion.h2>
        )}
      </AnimatePresence>

      {phase === "revealed" && (
        <motion.div
          className="relative z-10 w-full max-w-5xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            className="text-center font-hand text-2xl text-lavender-700 mb-10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            A little scrapbook, from the very beginning.
          </motion.p>

          {/* Responsive polaroid scrapbook grid — auto-supports any number
              of images added to BABY_IMAGES / dropped into /public/baby */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10 place-items-center">
            {BABY_IMAGES.map((img, i) => (
              <motion.div
                key={img.src}
                className="group bg-white p-3 pb-8 shadow-polaroid w-full max-w-[220px] cursor-default"
                style={{ rotate: ROTATIONS[i % ROTATIONS.length] }}
                initial={{ opacity: 0, y: 30, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                whileHover={{
                  scale: 1.07,
                  rotate: 0,
                  boxShadow: "0 20px 45px -10px rgba(107,70,160,0.45)",
                }}
              >
                <div className="relative w-full aspect-square bg-lavender-100 overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.caption}
                    fill
                    sizes="220px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display =
                        "none";
                    }}
                  />
                </div>
                <p className="mt-3 font-hand text-center text-lavender-700">
                  {img.caption}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.p
            className="text-center font-hand text-2xl md:text-3xl text-lavender-800 text-shadow-glow mt-14"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + BABY_IMAGES.length * 0.15 }}
          >
            You&apos;ve always been beautiful, and you&apos;ll always be
            loved. 💜
          </motion.p>
        </motion.div>
      )}
    </section>
  );
}
