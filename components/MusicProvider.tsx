"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import { BACKGROUND_MUSIC_SRC } from "@/lib/data";

type MusicContextValue = {
  isPlaying: boolean;
  isMuted: boolean;
  begin: () => void;
  toggleMute: () => void;
  duck: () => void;
  unduck: () => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used within MusicProvider");
  return ctx;
}

const BASE_VOLUME = 0.45;
const DUCK_VOLUME = 0.08;

export default function MusicProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const fadeTo = useCallback((target: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const step = () => {
      if (!audio) return;
      const diff = target - audio.volume;
      if (Math.abs(diff) < 0.02) {
        audio.volume = target;
        return;
      }
      audio.volume += diff * 0.12;
      requestAnimationFrame(step);
    };
    step();
  }, []);

  const begin = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        fadeTo(BASE_VOLUME);
      })
      .catch(() => {
        // Autoplay blocked — silently ignore, user can still browse the site.
      });
  }, [fadeTo]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) audioRef.current.muted = next;
      return next;
    });
  }, []);

  const duck = useCallback(() => fadeTo(DUCK_VOLUME), [fadeTo]);
  const unduck = useCallback(() => fadeTo(BASE_VOLUME), [fadeTo]);

  return (
    <MusicContext.Provider
      value={{ isPlaying, isMuted, begin, toggleMute, duck, unduck }}
    >
      <audio ref={audioRef} src={BACKGROUND_MUSIC_SRC} loop preload="auto" />
      {children}
    </MusicContext.Provider>
  );
}
