import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gameCategories } from "@/libs/data/gameCategories";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Games — Play Free Online",
  description:
    "Browse all free online game categories. Puzzle, action and more. No download needed, play instantly in your browser.",
};

export default function GamesPage() {
  const categories = gameCategories.filter((c) => c.games.length > 0);
  const totalGames = categories.reduce((sum, c) => sum + c.games.length, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 bg-white dark:bg-gray-950 transition-colors duration-300 min-h-screen">
      {/* Header */}
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white transition-colors">
          All Games
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mt-2">
          {totalGames} free games across {categories.length}{" "}
          {categories.length === 1 ? "category" : "categories"}. Pick a
          category and start playing, no download needed.
        </p>
      </header>

      {/* Category grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/games/${cat.slug}`}
            className="group flex flex-col border border-gray-200 dark:border-gray-800 rounded-xl p-5 hover:border-cyan-500/50 dark:hover:border-cyan-500/50 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors shadow-sm dark:shadow-none bg-white dark:bg-transparent"
          >
            <div className="flex items-center justify-between mb-3">
              <cat.icon className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
                {cat.games.length} {cat.games.length === 1 ? "game" : "games"}
              </span>
            </div>

            <h2 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
              {cat.title}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-300 mt-1 line-clamp-2">
              {cat.description}
            </p>

            {/* First few game names */}
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-3 line-clamp-1">
              {cat.games
                .slice(0, 3)
                .map((g) => g.name)
                .join(" · ")}
              {cat.games.length > 3 ? " · ..." : ""}
            </p>

            <span className="mt-4 text-sm font-medium text-cyan-600 dark:text-cyan-400 flex items-center gap-1">
              Browse games
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}