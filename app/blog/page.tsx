import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/libs/blogData";
import { BookOpen, Calendar, Clock, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gaming Blog & Guides — AprilGamer",
  description: "Read the latest gaming tips, strategies, and articles on AprilGamer.",
};

export default function BlogIndexPage() {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
      
      <div className="max-w-5xl mx-auto px-4 py-16">
        
        {/* ஹெடர் செக்ஷன் */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 flex items-center justify-center gap-3">
            <BookOpen className="w-10 h-10 text-cyan-600 dark:text-cyan-400" />
            Gaming Blog
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Tips, tricks, and news from the AprilGamer team. Learn how to master your favorite games.
          </p>
        </div>

        {blogPosts.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
            <p className="text-gray-500 text-lg">No blog posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link 
                key={post.slug} 
                href={`/blog/${post.slug}`}
                className="group flex flex-col bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:shadow-xl hover:border-cyan-500/50 transition-all duration-300"
              >
                {/* இமேஜ் தம்ப்நெயில் */}
                <div className="relative w-full aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
                  {post.image && (
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  {/* கேட்டகிரி டேக் (விருப்பம்) */}
                  {post.tags && post.tags.length > 0 && (
                    <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-md">
                      {post.tags[0]}
                    </div>
                  )}
                </div>

                {/* கன்டென்ட் */}
                <div className="p-5 flex-1 flex flex-col">
                  <h2 className="text-xl font-bold mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2 flex-1">
                    {post.description}
                  </p>
                  
                  {/* தேதி & ரீட் டைம் */}
                  <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-200 dark:border-gray-800 pt-3 mt-auto">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {post.date}
                    </span>
                    <span className="flex items-center gap-1 text-cyan-600 dark:text-cyan-400 font-medium">
                      Read More <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}