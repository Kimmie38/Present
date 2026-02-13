import { lovedThings } from "@/app/data/content";

export default function LovedThingsSection() {
  return (
    <section className="px-4 py-20 max-w-5xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-red-600 dark:text-pink-300 mb-4">
        Things I Love About You
      </h2>

      <p className="text-center text-rose-600 dark:text-rose-400 mb-12">
        Not just the big things — but the quiet details too.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lovedThings.map((thing, index) => (
          <div
            key={index}
            className="bg-white/80 backdrop-blur-md dark:bg-slate-800/80 rounded-xl p-6 shadow-md hover:shadow-xl transition-all transform hover:scale-[1.02]"
            style={{
              animation: `fade-in-up 0.8s ease-out ${index * 0.08}s both`,
            }}
          >
            <div className="flex items-start gap-4">
              <span className="text-2xl">💗</span>
              <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
                {thing}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
