"use client";

import { useState } from "react";
import AudioPlayerCard from "../ui/AudioPlayerCard";

const songs = [
  {
    title: "All of Me",
    artist: "John Legend",
    src: "/music/Song1.mp3",
    emoji: "🎵",
    memory: "This song reminds me of the moment I realized I was in love with you, and how I want to give you all of me and love you unconditionally forever."
  },
  {
    title: "Wait For Me",
    artist: "Johnny Drille",
    src: "/music/Song2.mp3",
    emoji: "🎶",
    memory: "I want my Baby to wait for me cause i'll never leave her side."
  },
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    src: "/music/Song3.mp3",
    emoji: "🎼",
    memory: "It reminds me of the moment I realized you were different and Perfect in Every Way."
  },
  {
    title: "Like I'm gonna loose you",
    artist: "Megain Trainor and John Legend",
    src: "/music/Song4.mp3",
    emoji: "🎹",
    memory: "Because falling for you felt natural and i'm going to love you more and more everyday"
  },
  {
    title: "Hallelujah",
    artist: "Johnny Drill",
    src: "/music/Song5.mp3",
    emoji: "💖",
    memory: "Can't wait to here my Baby sing this song to me, it reminds me of how you make me feel, like i'm in heaven and i want to be with you forever."
  }
];

export default function SongsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="px-4 py-24 max-w-5xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-bold text-center text-red-600 dark:text-pink-300 mb-4">
        Our Soundtrack
      </h2>

      <p className="text-center text-rose-600 dark:text-rose-400 mb-14">
        Every song tells a piece of our story.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {songs.map((song, index) => (
          <AudioPlayerCard
            key={index}
            {...song}
            active={activeIndex === index}
            onPlay={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </section>
  );
}
