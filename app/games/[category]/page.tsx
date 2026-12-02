import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { gameCategories } from "@/libs/data/gameCategories";
import type { Metadata } from "next";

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

// 👇 1. நாம `params`-ஐ படிக்கிற ஒரு தனி (Child) கம்போனென்ட் உருவாக்குறோம்
async function CategoryContent({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = gameCategories.find((c) => c.slug === category);
  if (!cat) notFound();

  return (
    <>
      {/* Category header */}
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          {/* 👇 ஐகான் கலர் மாற்றம் */}
          <cat.icon className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white transition-colors">
            {cat.title}
          </h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
          {cat.description}
        </p>
      </header>

      {/* Game grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cat.games.map((game) => (
          <Link
            key={game.slug}
            href={`/games/${cat.slug}/${game.slug}`}
            // 👇 கார்டு பேக்ரவுண்ட் மற்றும் பார்டர் கலர் மாற்றம்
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
    </>
  );
}

// 👇 2. Main Page கம்போனென்ட் (இது `params`-ஐ நேரடியா படிக்காது)
export default function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  return (
    // 👇 மெயின் கன்டெய்னர்
    <div className="max-w-6xl mx-auto px-4 py-12 bg-white dark:bg-gray-950 transition-colors duration-300 min-h-screen">
      
      {/* 👇 3. Child கம்போனென்ட்டை Suspense-க்கு உள்ள வைக்கிறோம் */}
      <Suspense 
        fallback={
          <div className="h-96 bg-gray-200 dark:bg-gray-800 animate-pulse rounded-xl" />
        }
      >
        <CategoryContent params={params} />
      </Suspense>
      
    </div>
  );
}