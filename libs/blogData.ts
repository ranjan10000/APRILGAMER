export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  image: string; // 👈 புதுசா சேர்த்த இமேஜ்
  gameLink: string; // 👈 Play Now பட்டன் போக வேண்டிய லிங்க்
  content: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-play-2048",
    title: "How to Play 2048 – Best Strategies to Win",
    description: "Master the art of merging tiles. Learn the best strategies to reach the 2048 tile.",
    date: "2025-11-15",
    tags: ["2048", "strategy", "puzzle"],
    image: "/images/blog/2048-cover.jpg", // 👈 உங்க இமேஜ் பாத் (public/images/blog/...)
    gameLink: "/games/puzzle/2048", // 👈 Play Now பட்டன் லிங்க்
    content: `
## How to Play 2048 – Best Strategies to Win

Have you ever tried to reach the 2048 tile but failed? 

I remember when I first played 2048. I kept swiping randomly, and the board filled up in minutes. I thought it was just a game of luck. But after playing for weeks, I realized it is a game of **strategy and patience**.

This guide will show you exactly how to win 2048.

**Quick access:** [Play 2048 here](/games/puzzle/2048)

---

## 1. Keep Your Highest Tile in a Corner

This is the most important rule. Pick a corner (e.g., bottom-right) and try to keep your highest tile there. Never move it out unless absolutely necessary.

### Why does this work?
If your highest tile is in the corner, you can build a chain of decreasing numbers next to it.

---

## 2. Build a Chain of Numbers

Arrange your tiles in a descending order next to your highest tile.

**Example:**
- Bottom Right: 256
- Next: 128
- Next: 64
- Next: 32

When new tiles appear, you can easily merge them.
    `
  }
];