"use client";

import { useState } from "react";

const letters = [
  {
    title: "Open when you miss me",
    message: "Close your eyes and imagine me there with you. I am always closer than you think.",
  },
  {
    title: "Open when you feel stressed",
    message: "You are stronger than any challenge. And you will never face anything alone.",
  },
  {
    title: "Open when you doubt yourself",
    message: "I see your strength, your beauty, your heart — even when you can't.",
  },
  {
    title: "Open when you can't sleep",
    message: "Close Your eyes and feel my arms around you. I'm there, holding you close, always.",
  },
  {
    title: "Open when you need to feel loved",
    message: "You are chosen. Every single day. By me I LOVE MY BABY SO MUCH.",
  },
];

export default function MemoriesSection() {
  const [opened, setOpened] = useState<number[]>([]);

  const handleOpenLetter = (index: number) => {
    if (!opened.includes(index)) setOpened([...opened, index]);
  };

  return (
    <section className="px-4 py-24 max-w-md mx-auto min-h-screen">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-red-600 dark:text-pink-300 mb-12">
        Our Memories
      </h2>

      <div className="space-y-6">
        {letters.map((letter, index) => {
          const isOpen = opened.includes(index);
          return (
            <div
              key={index}
              onClick={() => handleOpenLetter(index)}
              className="cursor-pointer relative transition-all duration-500"
            >
              <div
                className={`rounded-2xl p-6 shadow-xl transition-all duration-500 ${
                  isOpen
                    ? "bg-gradient-to-r from-pink-300 via-rose-300 to-red-300 scale-105"
                    : "bg-gradient-to-r from-pink-100 via-rose-100 to-red-200 dark:from-pink-900 dark:via-rose-900 dark:to-red-700"
                }`}
              >
                <h3 className="text-lg font-semibold text-center text-rose-400 dark:text-rose-500">
                  {letter.title}
                </h3>
                {isOpen && (
                  <p className="mt-4 text-sm text-gray-800 dark:text-rose-500 text-center leading-relaxed animate-fade-in">
                    {letter.message}
                  </p>
                )}
              </div>

              {isOpen && (
                <div className="absolute -top-3 -right-3 text-xl animate-burst">
                  💖
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
