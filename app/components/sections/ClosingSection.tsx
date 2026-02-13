"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ClosingSection() {
  const [showEnvelope, setShowEnvelope] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll detection to show envelope
  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          setShowEnvelope(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // check immediately
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const myLoveLetter = `My Dearest Love,

From the moment I met you, my world changed.
Your laughter, your warmth, your kindness — every day with you is a gift all the time spent staring at each other on the balcony i love you more each day.

I want to keep choosing you, loving you, and making memories together.
Forever yours, always. 💖`;

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative"
    >
      {/* Section Text */}
      <div className="text-center max-w-2xl fade-in-up">
        <h2 className="text-3xl md:text-5xl font-bold text-red-600 dark:text-pink-300 mb-6">
          Forever Yours
        </h2>

        <p className="text-lg md:text-xl text-rose-700 dark:text-rose-300 mb-4">
          With all my love — today and always.
        </p>

        <p className="text-md text-rose-600 dark:text-rose-400 mb-8 opacity-80">
          Thank you for being my safe place, my joy, and my favorite person.
        </p>

        <div className="text-6xl animate-pulse">
          💞
        </div>
      </div>

      {/* Envelope Animation */}
      <AnimatePresence>
        {showEnvelope && !showLetter && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 12 }}
            onClick={() => setShowLetter(true)}
            className="fixed bottom-20 left-1/2 transform -translate-x-1/2 cursor-pointer z-50"
          >
            <div className="bg-red-500 dark:bg-rose-600 rounded-lg w-20 h-14 shadow-lg flex items-center justify-center text-2xl animate-bounce">
              💌
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Old Paper Love Letter */}
      <AnimatePresence>
        {showLetter && (
          <motion.div
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 200, opacity: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 14 }}
            className="fixed inset-0 flex items-center justify-center px-6 z-50"
          >
            <div
              className="w-full max-w-md p-8 rounded-3xl shadow-2xl border border-rose-300 overflow-y-auto max-h-[80vh]"
              style={{
                backgroundImage: `url('/images/old-vintage-paper.jpg')`, // your old-paper image
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <pre className="whitespace-pre-wrap text-rose-900 dark:text-rose-900 text-lg leading-relaxed font-[Dancing_Script]">
                {myLoveLetter}
              </pre>

              <button
                onClick={() => setShowLetter(false)}
                className="mt-6 px-6 py-2 rounded-full bg-red-500 dark:bg-rose-600 text-white shadow hover:scale-105 transition-transform"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
