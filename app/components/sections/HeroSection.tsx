export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative">
      <div className="text-center max-w-3xl fade-in-up">
        <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 bg-clip-text text-transparent mb-6 pulse-scale">
          Happy Valentine's Day
        </h1>

        <p className="text-xl md:text-2xl text-rose-700 dark:text-rose-300 mb-4">
          To my favorite person in the world
        </p>

        <p className="text-md md:text-lg text-rose-600 dark:text-rose-400 mb-8 opacity-80">
          Every moment with you feels like something I never want to lose.
        </p>

        <div className="text-6xl md:text-8xl animate-bounce">
          💕
        </div>
      </div>
    </section>
  );
}
