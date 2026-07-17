"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { VOICE_NOTE_SRC } from "@/lib/data";
import { useMusic } from "./MusicProvider";

function formatTime(seconds: number) {
  if (!isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

const BAR_COUNT = 28;
const barHeights = Array.from(
  { length: BAR_COUNT },
  (_, i) => 6 + ((i * 53) % 20)
);

export default function VoiceNotePlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { duck, unduck } = useMusic();

  const [isPlaying, setIsPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.9);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => setCurrent(audio.currentTime);
    const onLoaded = () => setDuration(audio.duration || 0);
    const onEnd = () => {
      setIsPlaying(false);
      unduck();
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("ended", onEnd);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("ended", onEnd);
    };
  }, [unduck]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      unduck();
    } else {
      duck();
      audio.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const value = Number(e.target.value);
    audio.currentTime = value;
    setCurrent(value);
  };

  const changeVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setVolume(value);
    if (audioRef.current) audioRef.current.volume = value;
    setMuted(value === 0);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !muted;
    audio.muted = next;
    setMuted(next);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <audio ref={audioRef} src={VOICE_NOTE_SRC} preload="metadata" />

      {/* Cassette body */}
      <div className="relative rounded-2xl bg-gradient-to-br from-lavender-700 via-lavender-600 to-lavender-800 p-6 shadow-glass border border-lavender-300/40">
        <div className="flex items-center justify-between mb-4">
          <span className="font-hand text-blush text-lg">a voice note ♥</span>
          <div className="flex gap-2">
            {[0, 1].map((i) => (
              <motion.div
                key={i}
                className="w-6 h-6 rounded-full border-2 border-blush/70 flex items-center justify-center"
                animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                transition={{
                  duration: 2.2,
                  repeat: isPlaying ? Infinity : 0,
                  ease: "linear",
                }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-blush/70" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Waveform */}
        <div className="flex items-end gap-[3px] h-14 mb-4 px-1">
          {barHeights.map((h, i) => {
            const progress = duration ? current / duration : 0;
            const isPast = i / BAR_COUNT <= progress;
            return (
              <motion.div
                key={i}
                className={`flex-1 rounded-full ${
                  isPast ? "bg-blush" : "bg-white/25"
                }`}
                style={{ height: h }}
                animate={
                  isPlaying
                    ? { scaleY: [1, 1.4, 0.8, 1.2, 1] }
                    : { scaleY: 1 }
                }
                transition={{
                  duration: 1 + (i % 4) * 0.2,
                  repeat: isPlaying ? Infinity : 0,
                  delay: i * 0.03,
                }}
              />
            );
          })}
        </div>

        {/* Progress */}
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={current}
          onChange={seek}
          className="w-full accent-blush h-1 mb-2 cursor-pointer"
        />
        <div className="flex justify-between text-xs text-lavender-100 mb-4">
          <span>{formatTime(current)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <button
            onClick={toggle}
            className="w-12 h-12 rounded-full bg-blush text-lavender-900 flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform"
            aria-label={isPlaying ? "Pause voice note" : "Play voice note"}
          >
            {isPlaying ? (
              <Pause size={20} fill="currentColor" />
            ) : (
              <Play size={20} fill="currentColor" className="ml-0.5" />
            )}
          </button>

          <div className="flex items-center gap-2 w-32">
            <button
              onClick={toggleMute}
              className="text-lavender-100 hover:text-white"
              aria-label={muted ? "Unmute" : "Mute"}
            >
              {muted || volume === 0 ? (
                <VolumeX size={18} />
              ) : (
                <Volume2 size={18} />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={muted ? 0 : volume}
              onChange={changeVolume}
              className="w-full accent-blush h-1 cursor-pointer"
            />
          </div>
        </div>
      </div>

      <p className="text-center font-hand text-lavender-500 text-sm mt-3">
        (the background song softens while you listen)
      </p>
    </div>
  );
}
