import { cacheLife } from "next/cache";
import Link from "next/link";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    // 👇 bg-white dark:bg-gray-950, border-gray-200 dark:border-gray-800 னு மாத்தியிருக்கேன்
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 py-8 mt-auto transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <p className="text-sm text-gray-600 dark:text-gray-400">
          © {year} AprilGamer. All rights reserved.
        </p>
        
        <div className="flex gap-6 text-sm text-gray-600 dark:text-gray-400">
          <Link href="/about" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition">
            About
          </Link>
          <Link href="/privacy" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition">
            Privacy
          </Link>
          <Link href="/contact" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition">
            Contact
          </Link>
             <Link href="/blog" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition">
            Blog
          </Link>
        </div>
        
      </div>
    </footer>
  );
}