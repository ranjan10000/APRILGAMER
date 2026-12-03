import Link from "next/link";
import { Gamepad2, Home, ArrowRight } from "lucide-react";
import { gameCategories } from "@/libs/data/gameCategories";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  const categories = gameCategories.filter((c) => c.games.length > 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 md:py-24 bg-white dark:bg-gray-950 transition-colors duration-300 min-h-[70vh] flex flex-col items-center text-center">
      <div className="w-20 h-20 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-6">
        <Gamepad2 className="w-10 h-10 text-cyan-600 dark:text-cyan-400" />
      </div>

      <p className="text-6xl md:text-8xl font-extrabold text-cyan-600 dark:text-cyan-400">
        404
      </p>
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-4">
        Game Over! Page Not Found
      </h1>
      <p className="text-gray-600 dark:text-gray-400 max-w-md mt-3">
        Neenga theduna page illa, illana move aagi irukkalam. Verae game
        vilayaadalaam, vaanga!
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-6 py-3 rounded-xl shadow-md transition"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </Link>
        <Link
          href="/games"
          className="inline-flex items-center justify-center gap-2 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white font-bold px-6 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition"
        >
          Browse All Games
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {categories.length > 0 && (
        <div className="w-full mt-14 pt-10 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-5">
            Or pick a category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-left">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/games/${c.slug}`}
                className="group flex items-center gap-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 hover:border-cyan-500/50 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0 group-hover:bg-cyan-50 dark:group-hover:bg-cyan-900/30 transition-colors">
                  <c.icon className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    {c.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {c.games.length} {c.games.length === 1 ? "game" : "games"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}