import { notFound } from "next/navigation";
import { gameCategories } from "@/libs/data/gameCategories";
import GamePlayer from "@/components/GamePlayer";
import GameInfo from "@/components/GameInfo";
import RelatedGames from "@/components/RelatedGames";
import type { Metadata } from "next";

export const instant = false;

const SITE_URL = "https://www.aprilgamer.com";

export async function generateStaticParams() {
  return gameCategories.flatMap((cat) =>
    cat.games.map((g) => ({ category: cat.slug, game: g.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; game: string }>;
}): Promise<Metadata> {
  const { category, game } = await params;

  const cat = gameCategories.find((c) => c.slug === category);
  const gameData = cat?.games.find((g) => g.slug === game);

  if (!gameData) {
    return {
      title: "Game Not Found",
      robots: { index: false, follow: false },
    };
  }

  const { title, description, keywords } = gameData.seo;
  const url = `${SITE_URL}/games/${category}/${game}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "AprilGamer",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ category: string; game: string }>;
}) {
  const { category, game } = await params;

  const cat = gameCategories.find((c) => c.slug === category);
  if (!cat) notFound();

  const gameData = cat.games.find((g) => g.slug === game);
  if (!gameData) notFound();

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: gameData.name,
    description: gameData.seo.description,
    applicationCategory: "Game",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-white dark:bg-gray-950 transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* TOP: GAME PLAYER */}
      <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col shrink-0 border-b border-gray-200 dark:border-gray-800 relative">
        <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900 shrink-0 flex items-center justify-between z-10 transition-colors">
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">
            Play {gameData.name} Online for Free
          </h1>
        </div>

        <div className="flex-1 w-full relative bg-black min-h-[500px]">
          <GamePlayer gameId={gameData.embedUrl} title={gameData.name} />
        </div>
      </div>

      {/* BOTTOM: GAME INFO */}
      <div className="w-full bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
        <GameInfo gameId={gameData.embedUrl} />
      </div>

      {/* RELATED GAMES */}
      <RelatedGames category={category} currentGame={game} />
    </div>
  );
}