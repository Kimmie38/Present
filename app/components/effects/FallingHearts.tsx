"use client";
import { useEffect, useState } from "react";

export default function FallingHearts() {
  const [hearts, setHearts] = useState<
    Array<{ id: number; left: number; duration: number }>
  >([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now() + Math.random(),
        left: Math.random() * 100,
        duration: Math.random() * 3 + 3,
      };

      setHearts((prev) => [...prev, newHeart]);

      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
      }, (newHeart.duration + 1) * 1000);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="falling-heart"
          style={{
            left: `${heart.left}%`,
            animation: `fall ${heart.duration}s linear forwards`,
          }}
        >
          ❤️
        </div>
      ))}
    </>
  );
}
