import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/libs/blogData";
import { ArrowLeft, Calendar, User, Play } from "lucide-react";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import "../blog.css";
import RelatedPosts from "../RelatedPosts";
// 👇 1. SEO மெட்டாடேட்டா (OG Images உடன்)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aprilgamer.com";
  const postUrl = `${siteUrl}/blog/${post.slug}`;
  // இமேஜ் லிங்க் (உங்க டொமைன் பேரை இங்க மாத்திக்கோங்க)
  const ogImageUrl = post.image.startsWith("http") ? post.image : `${siteUrl}${post.image}`;

  return {
    title: `${post.title} — AprilGamer Blog`,
    description: post.description,
    keywords: post.tags.join(", "),
    alternates: { canonical: postUrl },
    openGraph: {
      title: post.title,
      description: post.description,
      url: postUrl,
      siteName: "AprilGamer",
      type: "article",
      publishedTime: post.date,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogImageUrl],
    },
  };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

// 👇 2. Blog Content Component
async function BlogPostContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aprilgamer.com";
  const postUrl = `${siteUrl}/blog/${post.slug}`;
  const imageUrl = post.image.startsWith("http") ? post.image : `${siteUrl}${post.image}`;

  // 👇 3. JSON-LD Schema (Google Bot-க்காக)
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "image": imageUrl,
    "datePublished": post.date,
    "author": {
      "@type": "Organization",
      "name": "AprilGamer Team"
    },
    "publisher": {
      "@type": "Organization",
      "name": "AprilGamer",
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/favicon.ico`
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": postUrl
    }
  };

  return (
      <>
    <div className="max-w-3xl mx-auto px-4 py-16">
      
      {/* 👇 JSON-LD Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-cyan-600 dark:text-cyan-400 hover:underline mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Blog
      </Link>

      <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
        {post.title}
      </h1>

      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-8 pb-8 border-b border-gray-200 dark:border-gray-800">
        <span className="flex items-center gap-1">
          <User className="w-4 h-4" /> AprilGamer Team
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="w-4 h-4" /> {post.date}
        </span>
      </div>

      <div className="mb-8 flex flex-col items-center">
        <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-800 mb-6 bg-gray-100 dark:bg-gray-800">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
        
        <Link
          href={post.gameLink}
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-2"
        >
          <Play className="w-5 h-5 fill-current" />
          Play Now
        </Link>
      </div>

      <div
        className="prose prose-lg dark:prose-invert max-w-none 
          prose-headings:text-gray-900 dark:prose-headings:text-white
          prose-p:text-gray-600 dark:prose-p:text-gray-300
          prose-a:text-cyan-600 dark:prose-a:text-cyan-400
          prose-strong:text-gray-900 dark:prose-strong:text-white
          prose-ul:text-gray-600 dark:prose-ul:text-gray-300"
      >
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </div>
     <div className="px-4 pb-16">
      <RelatedPosts currentSlug={post.slug} posts={blogPosts} />
    </div>
    </>
  );
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
      <Suspense
        fallback={
          <div className="max-w-3xl mx-auto px-4 py-16 space-y-6">
            <div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
            <div className="h-12 w-3/4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
            <div className="h-4 w-48 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
            <div className="h-64 w-full bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse" />
          </div>
        }
      >
        <BlogPostContent params={params} />
      </Suspense>
    </div>
  );
}