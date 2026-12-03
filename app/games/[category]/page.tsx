import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { gameCategories } from "@/libs/data/gameCategories";
import type { Metadata } from "next";

export const instant = false;

export async function generateStaticParams() {
  return gameCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = gameCategories.find((c) => c.slug === category);
  if (!cat) return { title: "Category Not Found" };

  return {
    title: `${cat.title} — Play Free Online`,
    description: cat.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = gameCategories.find((c) => c.slug === category);

  // Suspense/skeleton ku munnadiye check pannurom
  if (!cat) notFound();

  const otherCategories = gameCategories.filter(
    (c) => c.slug !== cat.slug && c.games.length > 0
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 bg-white dark:bg-gray-950 transition-colors duration-300 min-h-screen">
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <cat.icon className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white transition-colors">
            {cat.title}
          </h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
          {cat.description}
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cat.games.map((game) => (
          <Link
            key={game.slug}
            href={`/games/${cat.slug}/${game.slug}`}
            className="group border border-gray-200 dark:border-gray-800 rounded-xl p-5 hover:border-cyan-500/50 dark:hover:border-cyan-500/50 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors shadow-sm dark:shadow-none bg-white dark:bg-transparent"
          >
            <game.icon className="w-8 h-8 text-cyan-600 dark:text-cyan-400 mb-3" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
              {game.name}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-300 mt-1 line-clamp-2">
              {game.description}
            </p>
          </Link>
        ))}
      </div>

      {otherCategories.length > 0 && (
        <section className="mt-16 pt-10 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Explore Other Categories
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {otherCategories.map((c) => (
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
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-cyan-500 group-hover:translate-x-1 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}