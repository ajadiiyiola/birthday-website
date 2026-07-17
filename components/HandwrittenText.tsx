"use client";

import { motion } from "framer-motion";

export default function HandwrittenText({
  text,
  className = "",
  wordDelay = 0.045,
}: {
  text: string;
  className?: string;
  wordDelay?: number;
}) {
  const paragraphs = text.split("\n\n");
  let globalIndex = 0;

  return (
    <div className={className}>
      {paragraphs.map((para, pIdx) => {
        const words = para.split(" ");
        return (
          <p key={pIdx} className="mb-4 last:mb-0">
            {words.map((word, wIdx) => {
              const idx = globalIndex++;
              return (
                <motion.span
                  key={wIdx}
                  className="inline-block mr-[0.28em]"
                  initial={{ opacity: 0, y: 6, filter: "blur(2px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.35,
                    delay: idx * wordDelay,
                    ease: "easeOut",
                  }}
                >
                  {word}
                </motion.span>
              );
            })}
          </p>
        );
      })}
    </div>
  );
}
