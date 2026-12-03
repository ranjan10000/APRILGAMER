import Link from "next/link";
import { gameCategories } from "@/libs/data/gameCategories";
import { ArrowRight } from "lucide-react";

type CategoryItem = (typeof gameCategories)[number];
type GameItem = CategoryItem["games"][number];

function GameCard({ game, href }: { game: GameItem; href: string }) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 hover:border-cyan-500/50 hover:shadow-md transition-all"
    >
      <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0 group-hover:bg-cyan-50 dark:group-hover:bg-cyan-900/30 transition-colors">
        <game.icon className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
      </div>
      <div className="min-w-0">
        <h3 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
          {game.name}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mt-1">
          {game.description}
        </p>
      </div>
    </Link>
  );
}

function CategoryCard({ cat }: { cat: CategoryItem }) {
  // category ku icon irundha use pannum, illana first game icon
  const Icon =
    ((cat as { icon?: React.ElementType }).icon as React.ElementType) ||
    cat.games[0]?.icon;

  return (
    <Link
      href={`/games/${cat.slug}`}
      className="group flex items-center gap-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 hover:border-cyan-500/50 hover:shadow-md transition-all"
    >
      <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0 group-hover:bg-cyan-50 dark:group-hover:bg-cyan-900/30 transition-colors">
        {Icon && (
          <Icon className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
          {cat.title}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {cat.games.length} {cat.games.length === 1 ? "game" : "games"}
        </p>
      </div>
      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-cyan-500 group-hover:translate-x-1 transition-all shrink-0" />
    </Link>
  );
}

export default function RelatedGames({
  category,
  currentGame,
}: {
  category: string;
  currentGame: string;
}) {
  const cat = gameCategories.find((c) => c.slug === category);
  const related = cat ? cat.games.filter((g) => g.slug !== currentGame) : [];

  const otherCategories = gameCategories.filter(
    (c) => c.slug !== category && c.games.length > 0
  );

  if (related.length === 0 && otherCategories.length === 0) return null;

  return (
    <div className="mt-16 max-w-4xl mx-auto px-4 pb-16 border-t border-gray-200 dark:border-gray-800 pt-10 space-y-12">
      {/* SAME CATEGORY GAMES */}
      {cat && related.length > 0 && (
        <section>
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
              <GameCard
                key={game.slug}
                game={game}
                href={`/games/${cat.slug}/${game.slug}`}
              />
            ))}
          </div>
        </section>
      )}

      {/* OTHER CATEGORIES (cards only, no games) */}
      {otherCategories.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Explore Other Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {otherCategories.map((c) => (
              <CategoryCard key={c.slug} cat={c} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}