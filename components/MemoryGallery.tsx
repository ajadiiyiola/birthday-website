"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { GALLERY_IMAGES } from "@/lib/data";
import { X } from "lucide-react";

const rotations = [-4, 3, -2, 5, -5, 2];

export default function MemoryGallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="memories" className="relative py-28 px-6 bg-blush/20">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="font-hand text-2xl text-lavender-500 mb-1">
          a little gallery
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-lavender-900">
          Memories We Keep
        </h2>
      </motion.div>

      <div className="max-w-5xl mx-auto columns-2 md:columns-3 gap-6 space-y-6">
        {GALLERY_IMAGES.map((img, i) => (
          <motion.button
            key={img.src}
            onClick={() => setActive(i)}
            className="block w-full break-inside-avoid bg-white p-3 pb-6 shadow-polaroid text-left"
            style={{ rotate: rotations[i % rotations.length] }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 6) * 0.08 }}
            whileHover={{ scale: 1.04, rotate: 0, zIndex: 10 }}
          >
            <div className="relative w-full aspect-square bg-lavender-100 overflow-hidden">
              <Image
                src={img.src}
                alt={img.caption}
                fill
                sizes="(max-width: 768px) 45vw, 30vw"
                className="object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display =
                    "none";
                }}
              />
            </div>
            <p className="mt-3 font-hand text-lavender-700 text-center text-sm">
              {img.caption}
            </p>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[80] bg-lavender-900/80 backdrop-blur-sm flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="bg-white p-4 pb-10 max-w-md w-full shadow-2xl relative"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-3 right-3 text-lavender-500 hover:text-lavender-800 z-10"
                aria-label="Close"
              >
                <X size={22} />
              </button>
              <div className="relative w-full aspect-square bg-lavender-100">
                <Image
                  src={GALLERY_IMAGES[active].src}
                  alt={GALLERY_IMAGES[active].caption}
                  fill
                  sizes="400px"
                  className="object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display =
                      "none";
                  }}
                />
              </div>
              <p className="mt-4 font-hand text-xl text-center text-lavender-800">
                {GALLERY_IMAGES[active].caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
