"use client";

import { useRef, useState, useEffect } from "react";

interface Props {
  title: string;
  artist: string;
  src: string;
  emoji: string;
  memory: string;
  active: boolean;
  onPlay: () => void;
}

export default function AudioPlayerCard({
  title,
  artist,
  src,
  emoji,
  memory,
  active,
  onPlay,
}: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showMemory, setShowMemory] = useState(false);

  useEffect(() => {
    if (!active && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [active]);

  const fadeInPlay = () => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    audio.volume = 0;
    audio.play();
    let vol = 0;
    const fade = setInterval(() => {
      if (vol < 1) {
        vol += 0.05;
        audio.volume = vol;
      } else {
        clearInterval(fade);
      }
    }, 100);
  };

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      onPlay();
      fadeInPlay();
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const percent =
      (audioRef.current.currentTime / audioRef.current.duration) * 100;
    setProgress(percent || 0);
  };

  return (
    <div className="bg-white/80 backdrop-blur-md dark:bg-slate-800/80 rounded-2xl p-6 shadow-xl transition-all hover:shadow-2xl">

      {/* Top Row */}
      <div className="flex items-center justify-between mb-6">

        {/* Vinyl Disc */}
        <div className={`w-20 h-20 rounded-full bg-black flex items-center justify-center relative ${isPlaying ? "animate-spin-slow" : ""}`}>
          <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
        </div>

        <div className="flex-1 ml-6">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">
            {title}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            {artist}
          </p>
        </div>

        <button
          onClick={togglePlay}
          className="bg-pink-500 hover:bg-pink-600 text-white rounded-full w-14 h-14 flex items-center justify-center text-xl transition"
        >
          {isPlaying ? "⏸" : "▶"}
        </button>
      </div>

      {/* Waveform */}
      <div className="flex items-end gap-1 h-10 mb-4">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`w-1 bg-pink-500 rounded ${
              isPlaying ? "animate-wave" : ""
            }`}
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden mb-4">
        <div
          className="bg-pink-500 h-full transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Memory Toggle */}
      <button
        onClick={() => setShowMemory(!showMemory)}
        className="text-sm text-pink-600 dark:text-pink-400 hover:underline"
      >
        {showMemory ? "Hide why this song matters" : "Why this song reminds me of you"}
      </button>

      {showMemory && (
        <p className="mt-3 text-sm text-rose-600 dark:text-rose-300 italic">
          {memory}
        </p>
      )}

      <audio
        ref={audioRef}
        src={src}
        onTimeUpdate={handleTimeUpdate}
      />
    </div>
  );
}
