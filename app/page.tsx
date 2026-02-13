import FallingHearts from "./components/effects/FallingHearts";
import FloatingStickers from "./components/effects/FloatingStickers";

import HeroSection from "./components/sections/HeroSection";
import SongsSection from "./components/sections/SongSection";
import MessagesSection from "./components/sections/MessageSection";
import LovedThingsSection from "./components/sections/LovedThingsSection";
import MemoriesSection from "./components/sections/MemoriesSection";
import ClosingSection from "./components/sections/ClosingSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-pink-50 to-red-50 dark:from-slate-950 dark:via-rose-950 dark:to-red-950 relative overflow-hidden">
      <FallingHearts />
      <FloatingStickers />

      <HeroSection />
      <SongsSection />
      <MessagesSection />
      <LovedThingsSection />
      <MemoriesSection />
      <ClosingSection />
    </div>
  );
}
