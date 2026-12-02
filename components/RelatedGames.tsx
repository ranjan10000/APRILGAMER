import Link from "next/link";
import { gameCategories } from "@/libs/data/gameCategories";
import { ArrowRight } from "lucide-react";

export default function RelatedGames({
  category,
  currentGame,
}: {
  category: string;
  currentGame: string;
}) {
  // தற்போதைய கேட்டகிரியை கண்டுபிடிக்கிறோம்
  const cat = gameCategories.find((c) => c.slug === category);
  if (!cat) return null;

  // தற்போதைய கேமை தவிர்த்து மத்த கேம்ஸை மட்டும் எடுக்கிறோம்
  const related = cat.games.filter((g) => g.slug !== currentGame);

  // வேற கேம் இல்லைனா எதுவும் காட்ட வேண்டாம்
  if (related.length === 0) return null;

  return (
    <div className="mt-16 max-w-4xl mx-auto px-4 pb-16 border-t border-gray-200 dark:border-gray-800 pt-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          More {cat.title}
        </h2>
        <Link
          href={`/games/${cat.slug}`}
          className="text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
        >
          View All <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {related.map((game) => (
          <Link
            key={game.slug}
            href={`/games/${cat.slug}/${game.slug}`}
            className="group flex items-center gap-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 hover:border-cyan-500/50 hover:shadow-md transition-all"
          >
            <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0 group-hover:bg-cyan-50 dark:group-hover:bg-cyan-900/30 transition-colors">
              <game.icon className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                {game.name}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mt-1">
                {game.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}