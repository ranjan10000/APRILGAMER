import Link from "next/link";
import { gameCategories } from "@/libs/data/gameCategories";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      
      {/* Hero section */}
      <section className="text-center mb-16">
        {/* text-black dark:text-white னு மாத்தியிருக்கேன் */}
        <h1 className="text-4xl md:text-6xl font-bold text-black dark:text-white mb-4">
          Play Free Games <span className="text-cyan-600 dark:text-cyan-400">Instantly</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          No downloads. No sign-ups. Just click and play your favorite browser games.
        </p>
      </section>

      {/* Category grid */}
      <section>
        <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
          Browse by Category
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {gameCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/games/${cat.slug}`}
              // border-gray-300 dark:border-gray-800, hover:bg-gray-100 dark:hover:bg-gray-900 னு மாத்தியிருக்கேன்
              className="group border border-gray-300 dark:border-gray-800 rounded-xl p-6 hover:border-cyan-500/50 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors duration-300"
            >
              <cat.icon className="w-10 h-10 text-cyan-600 dark:text-cyan-400 mb-4" />
              <h3 className="text-xl font-semibold text-black dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition">
                {cat.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                {cat.games.length} games available
              </p>
            </Link>
          ))}
        </div>
      </section>
      
    </div>
  );
}