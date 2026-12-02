import { Gamepad2, Puzzle, Swords, Grid3x3, Hand, Dice5, Brain, Coins, Dices, Activity } from "lucide-react";

export type GameCategory = {
  slug: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string; 
  games: {
    name: string;
    slug: string;
    icon: React.ComponentType<{ className?: string }>;
    description: string;
    embedUrl: string;
    seo: { title: string; description: string; keywords: string };
  }[];
};

export const gameCategories: GameCategory[] = [
  {
    slug: "action",
    title: "Action Games",
    icon: Swords,
    description: "Experience intense action with these thrilling games.",
    games: [
      {
        name: "Zombie FPS",
        slug: "zombie-fps",
        icon: Gamepad2,
        description: "Survive waves of zombies in this fast browser FPS.",
        embedUrl: "zombie-fps",
        seo: {
          title: "Zombie FPS — Play Free Online Shooter",
          description: "Survive waves of zombies in this fast-paced browser FPS.",
          keywords: "zombie fps, browser shooter, free fps game",
        },
      },
    ],
  },
  {
    slug: "puzzle",
    title: "Puzzle Games",
    icon: Puzzle,
    description: "Challenge your mind with these engaging puzzle games.",
    games: [
      {
        name: "2048",
        slug: "2048",
        icon: Puzzle,
        description: "Slide and merge tiles to reach 2048.",
        embedUrl: "2048",
        seo: {
          title: "2048 — Play Free Online Puzzle",
          description: "Play 2048 free online. Slide and merge numbered tiles.",
          keywords: "2048 game, play 2048 online, number puzzle",
        },
      },
      {
  name: "Memory Card Game",
  slug: "memory-card-game",
  icon: Brain, // அல்லது Layers
  description: "Test your memory! Flip cards to find matching pairs.",
  embedUrl: "memory-card-game",
  seo: {
    title: "Memory Card Game — Play Free Online Matching Game",
    description: "Play the classic Memory Card Game online for free. Test your memory by flipping cards and matching pairs.",
    keywords: "memory card game, matching game, flip card game, memory puzzle, free memory game",
  },
},
    ],
  },
  // 👇 இந்த புது கேட்டகிரியை ஆட் பண்ணுங்க
  {
    slug: "classic",
    title: "Classic Games",
    icon: Dice5,
    description: "Play timeless classic games that never get old.",
    games: [
      {
        name: "Tic Tac Toe",
        slug: "tic-tac-toe",
        icon: Grid3x3,
        description: "Play the classic X and O game against a friend.",
        embedUrl: "tic-tac-toe",
        seo: {
          title: "Tic Tac Toe — Play Free Online X and O Game",
          description: "Play Tic Tac Toe online for free. The classic X and O game against a friend or the computer.",
          keywords: "tic tac toe, play tic tac toe online, x and o game, noughts and crosses, free puzzle game",
        },
      },
      {
        name: "Rock Paper Scissors",
        slug: "rock-paper-scissors",
        icon: Hand,
        description: "Play the classic Rock Paper Scissors game against the computer.",
        embedUrl: "rock-paper-scissors",
        seo: {
          title: "Rock Paper Scissors — Play Free Online",
          description: "Play Rock Paper Scissors online for free. Challenge the computer in the classic hand game.",
          keywords: "rock paper scissors, play rps online, free rock paper scissors game",
        },
      },
      {
  name: "Coin Flip",
  slug: "coin-flip",
  icon: Coins,
  description: "Flip a virtual coin and test your luck. Heads or Tails?",
  embedUrl: "coin-flip",
  seo: {
    title: "Coin Flip — Play Free Online Heads or Tails Game",
    description: "Play Coin Flip online for free. Test your luck with heads or tails against the computer.",
    keywords: "coin flip, heads or tails, flip a coin online, virtual coin toss",
  },
},
{
  name: "Dice Roll",
  slug: "dice-roll",
  icon: Dices,
  description: "Roll two virtual dice and test your luck. Get the highest score!",
  embedUrl: "dice-roll",
  seo: {
    title: "Dice Roll — Play Free Online Virtual Dice Game",
    description: "Play Dice Roll online for free. Roll two virtual dice and test your luck to get the highest score.",
    keywords: "dice roll, virtual dice, roll dice online, random dice generator",
  },
},// (Classic கேட்டகிரில சேர்க்கவும்)
{
  name: "Pong",
  slug: "pong-game",
  icon: Activity, // அல்லது Target
  description: "The classic retro arcade game. Bounce the ball and beat the computer!",
  embedUrl: "pong-game",
  seo: {
    title: "Pong — Play Free Online Classic Arcade Game",
    description: "Play the classic Pong game online for free. Challenge the computer in this retro arcade tennis game.",
    keywords: "pong game, retro arcade, classic pong, online pong",
  },
},
    ],
  },
];