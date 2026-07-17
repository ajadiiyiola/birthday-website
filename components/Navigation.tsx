"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";
import { useMusic } from "./MusicProvider";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isMuted, toggleMute } = useMusic();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[9999] transition-all duration-300 ${scrolled ? "backdrop-blur-xl bg-white/50 shadow-lg" : "bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-4">
          <h1 className="font-hand text-2xl text-lavender-700">
            Happy Birthday 💜
          </h1>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-medium text-lavender-800 hover:text-lavender-500 transition"
              >
                {link.label}
              </a>
            ))}

            <button
              onClick={toggleMute}
              className="p-2 rounded-full hover:bg-lavender-100"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={toggleMute}
              className="p-2 rounded-full hover:bg-lavender-100"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>

            <button
              onClick={() => setOpen(true)}
              className="p-2 rounded-full bg-lavender-600 text-white"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9998]"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35 }}
              className="fixed top-0 right-0 w-72 h-screen bg-white z-[9999] shadow-2xl"
            >
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="font-hand text-2xl text-lavender-700">
                  Our Corner 💜
                </h2>

                <button
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-full hover:bg-lavender-100"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex flex-col p-6 gap-6">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-lg font-semibold text-lavender-800 hover:text-lavender-500 transition"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}