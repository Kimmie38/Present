import { envelopes } from "@/app/data/content";
import EnvelopeCard from "../ui/EnvolpeCard";

export default function MessagesSection() {
  return (
    <section className="px-4 py-20 max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-red-600 dark:text-pink-300 mb-4">
        Messages for You
      </h2>

      <p className="text-center text-rose-600 dark:text-rose-400 mb-12">
        Little things I never want you to forget.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {envelopes.map((env) => (
          <EnvelopeCard
            key={env.id}
            message={env.message}
            delay={env.delay}
          />
        ))}
      </div>
    </section>
  );
}
