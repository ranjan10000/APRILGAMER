import { Suspense } from "react";
import { notFound } from "next/navigation";
import { gameCategories } from "@/libs/data/gameCategories";
import GamePlayer from "@/components/GamePlayer";
import GameInfo from "@/components/GameInfo";
import RelatedGames from "@/components/RelatedGames";
import type { Metadata } from "next";

// 👇 1. இங்க தான் உங்க SEO டேட்டாவை யூஸ் பண்றோம்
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

  // உங்க டேட்டா ஃபைல்ல இருக்கிற SEO டேட்டாவை இங்க எடுக்கிறோம்
  const { title, description, keywords } = gameData.seo;
  const url = `https://www.solvezi.com/games/${category}/${game}`; // உங்க டொமைன் பேரை இங்க மாத்திக்கோங்க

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

// --- Child component that reads params ---
async function GameContent({
  params,
}: {
  params: Promise<{ category: string; game: string }>;
}) {
  const { category, game } = await params;

  const cat = gameCategories.find((c) => c.slug === category);
  if (!cat) notFound();

  const gameData = cat.games.find((g) => g.slug === game);
  if (!gameData) notFound();

  // 👇 2. Schema (JSON-LD) டேட்டா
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
      
      {/* 👇 3. Schema (JSON-LD) ஸ்கிரிப்ட் */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* =========================================
          1. TOP SECTION: GAME PLAYER
          ========================================= */}
      <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col shrink-0 border-b border-gray-200 dark:border-gray-800 relative">
        
        <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900 shrink-0 flex items-center justify-between z-10 transition-colors">
          {/* 👇 4. H1 டேக்கை இன்னும் SEO ஃப்ரெண்ட்லியா மாத்தியிருக்கேன் */}
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">
            Play {gameData.name} Online for Free
            {/* {gameData.name} */}
          </h1>
        </div>
        
        <div className="flex-1 w-full relative bg-black min-h-[500px]">
          <GamePlayer gameId={gameData.embedUrl} title={gameData.name} />
        </div>
      </div>

      {/* =========================================
          2. BOTTOM SECTION: GAME INFO
          ========================================= */}
      <div className="w-full bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
        <GameInfo gameId={gameData.embedUrl} />
      </div>
   {/* 👇 3. RELATED GAMES (இங்க ஆட் பண்ணுங்க) */}
        <RelatedGames category={category} currentGame={game} />
    </div>
  );
}

// --- Page component ---
export default function GamePage({
  params,
}: {
  params: Promise<{ category: string; game: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="h-screen bg-white dark:bg-gray-950 flex items-center justify-center text-gray-900 dark:text-white transition-colors duration-300">
          Loading Game...
        </div>
      }
    >
      <GameContent params={params} />
    </Suspense>
  );
}