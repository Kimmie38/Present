interface Props {
  message: string;
  delay: number;
}

export default function EnvelopeCard({ message, delay }: Props) {
  return (
    <div className="envelope group cursor-pointer" style={{ animationDelay: `${delay}s` }}>
      <div className="bg-white dark:bg-slate-800 rounded-lg p-8 shadow-lg hover:shadow-2xl transition-all transform hover:scale-105">
        <div className="text-3xl mb-4">💌</div>
        <p className="text-lg text-gray-700 dark:text-gray-200 italic">
          "{message}"
        </p>
      </div>
    </div>
  );
}
