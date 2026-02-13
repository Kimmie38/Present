interface Props {
  title: string;
  artist: string;
  emoji: string;
}

export default function SongCard({ title, artist, emoji }: Props) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow glow">
      <div className="text-4xl mb-4">{emoji}</div>
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300">{artist}</p>
    </div>
  );
}
