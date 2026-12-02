import type { MetadataRoute } from "next";
import { gameCategories } from "@/libs/data/gameCategories";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aprilgamer.com";

  const gamePages = gameCategories.flatMap((cat) =>
    cat.games.map((game) => ({
      url: `${baseUrl}/games/${cat.slug}/${game.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }))
  );

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    ...gamePages,
  ];
}