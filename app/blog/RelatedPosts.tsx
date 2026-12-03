import Link from "next/link";
import Image from "next/image";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  image: string;
  gameLink?: string;
  content?: string;
};

type Props = {
  currentSlug: string; // தற்போதைய போஸ்ட் (இதை லிஸ்ட்ல காட்டக்கூடாது)
  posts: BlogPost[]; // எல்லா போஸ்ட்களும்
  limit?: number; // எத்தனை related போஸ்ட் காட்டணும் (default 3)
  basePath?: string; // blog URL பாத் (default "/blog")
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

export default function RelatedPosts({
  currentSlug,
  posts,
  limit = 3,
  basePath = "/blog",
}: Props) {
  const current = posts.find((p) => p.slug === currentSlug);
  const currentTags = new Set(current?.tags ?? []);

  // Other posts, scored by how many tags they share with the current post.
  // Ties (and posts with no shared tags) are sorted by newest first.
  const related = posts
    .filter((p) => p.slug !== currentSlug)
    .map((p) => ({
      post: p,
      score: p.tags.filter((t) => currentTags.has(t)).length,
    }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        new Date(b.post.date).getTime() - new Date(a.post.date).getTime()
    )
    .slice(0, limit)
    .map((item) => item.post);

  if (related.length === 0) return null;

  return (
    <section className="w-full max-w-5xl mx-auto mt-16 pt-10 border-t border-gray-200 dark:border-gray-800">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Related Posts
      </h2>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((post) => (
          <Link
            key={post.slug}
            href={`${basePath}/${post.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md hover:border-cyan-400 dark:hover:border-cyan-500 transition"
          >
            <div className="relative aspect-video w-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="flex flex-col flex-1 p-4">
              <time
                dateTime={post.date}
                className="text-xs text-gray-500 dark:text-gray-400 mb-2"
              >
                {formatDate(post.date)}
              </time>

              <h3 className="text-lg font-bold leading-snug text-gray-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                {post.title}
              </h3>

              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                {post.description}
              </p>

              {post.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-full text-xs font-medium bg-cyan-50 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <span className="mt-4 pt-3 text-sm font-semibold text-cyan-600 dark:text-cyan-400">
                Read more
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}