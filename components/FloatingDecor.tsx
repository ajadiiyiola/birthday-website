"use client";

import { motion } from "framer-motion";

type DecorItem = {
  type: "heart" | "sparkle" | "butterfly";
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
};

function seededDecor(count: number, types: DecorItem["type"][]): DecorItem[] {
  const items: DecorItem[] = [];
  for (let i = 0; i < count; i++) {
    const seed = i * 37.13;
    items.push({
      type: types[i % types.length],
      left: `${(seed * 7) % 100}%`,
      top: `${(seed * 13) % 100}%`,
      size: 14 + ((seed * 3) % 20),
      delay: (i % 6) * 0.6,
      duration: 5 + (i % 5),
    });
  }
  return items;
}

const ICONS = {
  heart: "♥",
  sparkle: "✦",
  butterfly: "🦋",
};

export default function FloatingDecor({
  count = 14,
  types = ["heart", "sparkle", "butterfly"],
  className = "",
}: {
  count?: number;
  types?: DecorItem["type"][];
  className?: string;
}) {
  const items = seededDecor(count, types);

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {items.map((item, i) => (
        <motion.span
          key={i}
          className={
            item.type === "heart"
              ? "absolute text-lavender-400/60"
              : item.type === "sparkle"
              ? "absolute text-gold-400/70"
              : "absolute opacity-70"
          }
          style={{
            left: item.left,
            top: item.top,
            fontSize: item.size,
          }}
          animate={{
            y: [0, -22, 0],
            x: [0, item.type === "butterfly" ? 14 : 0, 0],
            rotate: item.type === "butterfly" ? [0, 8, -8, 0] : [0, 0, 0],
            opacity: [0.25, 0.85, 0.25],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {ICONS[item.type]}
        </motion.span>
      ))}
    </div>
  );
}
