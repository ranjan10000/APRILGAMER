"use client";

import { useState, useEffect, useRef } from "react";
import { RotateCcw, Trophy } from "lucide-react";
import { sfx, unlockAudio } from "@/libs/audio";
import { useLocalStorage } from "@/components/useLocalStorage";

type Card = {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
};

type ModeKey = "easy" | "medium" | "hard";

// 👇 Mode settings: எத்தனை ஜோடி, எத்தனை column, அளவு எல்லாம் இங்க
const MODES: Record<
  ModeKey,
  { label: string; pairs: number; gridClass: string; textClass: string; maxWidthClass: string }
> = {
  easy: {
    label: "Easy",
    pairs: 6,
    gridClass: "grid-cols-4",
    textClass: "text-3xl md:text-4xl",
    maxWidthClass: "max-w-md",
  },
  medium: {
    label: "Medium",
    pairs: 8,
    gridClass: "grid-cols-4",
    textClass: "text-3xl md:text-4xl",
    maxWidthClass: "max-w-md",
  },
  hard: {
    label: "Hard",
    pairs: 12,
    gridClass: "grid-cols-6",
    textClass: "text-xl sm:text-2xl md:text-3xl",
    maxWidthClass: "max-w-xl",
  },
};

const MODE_KEYS: ModeKey[] = ["easy", "medium", "hard"];

const EMOJI_POOL = [
  // Animals
  "🐶", "🐱", "🦊", "🐻", "🐼", "🐨", "🦁", "🐮", "🐷", "🐸",
  "🐵", "🐔", "🐧", "🦄", "🐝", "🦋", "🐢", "🐙", "🦖", "🦕",
  "🐯", "🐰", "🐭", "🐹", "🦉", "🦅", "🐺", "🐗", "🐴", "🦓",
  "🦒", "🐘", "🦏", "🐪", "🐊", "🐍", "🦎", "🐬", "🐳", "🦈",
  "🐠", "🦀", "🦞", "🦑", "🐌", "🐞", "🦂", "🦜", "🦩", "🦚",
  "🦔", "🦦", "🦥", "🦘",

  // Food & fruits
  "🍎", "🍌", "🍇", "🍉", "🍓", "🍒", "🍑", "🍍", "🥥", "🥝",
  "🍋", "🍊", "🍐", "🍅", "🥭", "🫐", "🥑", "🥕", "🌽", "🍄",
  "🍕", "🍔", "🍟", "🌭", "🍿", "🍩", "🍪", "🎂", "🍦", "🍫",
  "🍭", "🥐",

  // Sports & games
  "⚽", "🏀", "🏈", "⚾", "🎾", "🏐", "🏉", "🎱", "🏓", "🏸",
  "🎯", "🎮", "🎲", "🎳", "🥊", "🛹",

  // Music & arts
  "🎸", "🎹", "🥁", "🎺", "🎻", "🎨", "🎭", "🎪", "🎤", "🎧",
  "🎬",

  // Vehicles
  "🚗", "🚕", "🚌", "🚑", "🚒", "🚓", "🏎️", "🚀", "✈️", "🚁",
  "🚲", "🛵", "🏍️", "🚜", "🚂", "🚢", "⛵", "🛶", "🚤", "🛸",

  // Nature & weather
  "🔥", "⭐", "🌈", "☀️", "🌙", "⚡", "❄️", "💧", "💎", "🎈",
  "🌸", "🌻", "🌹", "🌵", "🌴", "🍀", "🍁", "🌊", "🌋", "⛰️",
  "🌍", "☁️", "⛄", "🌪️", "☔",

  // Objects
  "🔑", "🔔", "📚", "✏️", "💡", "🎁", "👑", "🧲", "⏰", "📷",
  "☎️", "🔭", "🧭", "⚓", "🪁", "🧸", "🎩", "👓", "⌚", "💰"
];

export default function MemoryCardGame() {
  // Persisted: the game (and the chosen mode) resume after a refresh
  const [mode, setMode] = useLocalStorage<ModeKey>("memory-mode", "medium");
  const [cards, setCards] = useLocalStorage<Card[]>("memory-cards", []);
  const [moves, setMoves] = useLocalStorage("memory-moves", 0);
  const [matches, setMatches] = useLocalStorage("memory-matches", 0);
  const [isWon, setIsWon] = useLocalStorage("memory-won", false);

  // Temporary state (not saved)
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [isLocked, setIsLocked] = useState(false);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Fall back to medium if a bad value was ever saved
  const config = MODES[mode] ?? MODES.medium;
  const totalPairs = config.pairs;

  const initGame = (modeKey: ModeKey = mode) => {
    // Cancel any pending flip-back / match timeout from the previous game
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    const pairs = (MODES[modeKey] ?? MODES.medium).pairs;

    // 1. எமோஜி பூல்-ல இருந்து ரேண்டமா எமோஜிகளை தேர்ந்தெடுக்கணும்
    const shuffledPool = [...EMOJI_POOL].sort(() => Math.random() - 0.5);
    const selectedEmojis = shuffledPool.slice(0, pairs);

    // 2. அந்த எமோஜிகளை டபுள் பண்ணி (ஜோடி), மறுபடி ஷஃபிள் பண்ணணும்
    const deck: Card[] = [...selectedEmojis, ...selectedEmojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));

    setCards(deck);
    setFlippedIndices([]);
    setMoves(0);
    setMatches(0);
    setIsWon(false);
    setIsLocked(false);
  };

  const changeMode = (newMode: ModeKey) => {
    if (newMode === mode) return;
    setMode(newMode);
    initGame(newMode); // mode மாத்தினா புது கேம் ஆரம்பிக்கும்
  };

  // On load: start a new game if nothing valid is saved.
  // If the page was refreshed mid-turn, flip the unmatched cards back down
  // (flippedIndices isn't saved, so they'd otherwise be stuck face-up).
  useEffect(() => {
    if (cards.length !== totalPairs * 2) {
      initGame();
      return;
    }
    if (cards.some((c) => c.isFlipped && !c.isMatched)) {
      setCards((prev) => prev.map((c) => (c.isMatched ? c : { ...c, isFlipped: false })));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Clear any pending timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCardClick = (index: number) => {
    if (isLocked || cards[index].isFlipped || cards[index].isMatched) return;

    unlockAudio();

    setCards((prev) => prev.map((c, i) => (i === index ? { ...c, isFlipped: true } : c)));

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    sfx.lock();

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      setIsLocked(true);

      const [firstIndex, secondIndex] = newFlipped;

      // 👇 ரெண்டு எமோஜியும் ஒன்னா இருக்கான்னு செக் பண்றோம்
      if (cards[firstIndex].emoji === cards[secondIndex].emoji) {
        sfx.merge();

        timeoutRef.current = setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) =>
              i === firstIndex || i === secondIndex ? { ...c, isMatched: true } : c
            )
          );
          setFlippedIndices([]);
          setIsLocked(false);

          // Locked while waiting, so `matches` can't change in between
          const newMatches = matches + 1;
          setMatches(newMatches);
          if (newMatches === totalPairs) {
            setIsWon(true);
            sfx.win();
          }
        }, 500);
      } else {
        sfx.move();

        timeoutRef.current = setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) =>
              i === firstIndex || i === secondIndex ? { ...c, isFlipped: false } : c
            )
          );
          setFlippedIndices([]);
          setIsLocked(false);
        }, 800);
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-3 sm:p-4 transition-colors overflow-auto">
      {/* my-auto: centered when there's room, scrolls from the top when there isn't */}
      <div className="w-full my-auto flex flex-col lg:flex-row items-center justify-center gap-4 sm:gap-8 lg:gap-16">

      {/* வலது பக்கம் - கேம் போர்டு */}
      <div className={`relative w-full ${config.maxWidthClass} order-2 shrink-0`}>
        <div className={`grid ${config.gridClass} gap-2 md:gap-3`}>
          {cards.map((card, index) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(index)}
              disabled={isLocked}
              className={`aspect-square flex items-center justify-center ${config.textClass} rounded-xl transition-all duration-300 transform border-2 shadow-sm
                ${card.isFlipped || card.isMatched
                  ? "bg-white dark:bg-gray-700 border-cyan-400 dark:border-cyan-500 rotate-y-180"
                  : "bg-cyan-600 dark:bg-cyan-800 border-cyan-700 dark:border-cyan-900 text-transparent hover:bg-cyan-500 dark:hover:bg-cyan-700"
                }
                ${card.isMatched ? "opacity-50 scale-95" : "opacity-100 scale-100"}
              `}
              style={{ transformStyle: "preserve-3d" }}
            >
              <span className={`transition-opacity duration-300 ${card.isFlipped || card.isMatched ? "opacity-100" : "opacity-0"}`}>
                {card.emoji}
              </span>
            </button>
          ))}
        </div>

        {/* வெற்றி திரை */}
        {isWon && (
          <div className="absolute inset-0 bg-white/90 dark:bg-black/90 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center z-10 animate-in fade-in zoom-in duration-300">
            <Trophy className="w-16 h-16 text-yellow-500 mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">You Won!</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {config.label} mode: completed in {moves} moves.
            </p>
            <button
              onClick={() => initGame()}
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-8 py-3 rounded-xl shadow-lg transition flex items-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              Play Again
            </button>
          </div>
        )}
      </div>

      {/* இடது பக்கம் - ஸ்கோர் & பட்டன்கள் */}
      <div className="w-full max-w-md lg:max-w-xs flex flex-col items-center lg:items-start order-1 shrink-0">
        <div className="text-center lg:text-left mb-3 sm:mb-6">
          <h2 className="text-2xl sm:text-4xl font-bold text-cyan-600 dark:text-cyan-400">Memory Game</h2>
          <p className="hidden sm:block text-sm text-gray-500 dark:text-gray-400 mt-2">Find all the matching pairs!</p>
        </div>

        {/* Mode selector */}
        <div className="w-full mb-3 sm:mb-4">
          <p className="text-xs md:text-base text-gray-500 font-bold tracking-wider mb-2 text-center lg:text-left">Mode</p>
          <div className="grid grid-cols-3 gap-2">
            {MODE_KEYS.map((key) => (
              <button
                key={key}
                onClick={() => changeMode(key)}
                className={`flex flex-col items-center py-1.5 sm:py-2 rounded-xl text-sm md:text-base font-bold border transition ${
                  mode === key
                    ? "bg-cyan-600 text-white border-cyan-600"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {MODES[key].label}
                <span className="text-[12px] font-medium opacity-80">{MODES[key].pairs} pairs</span>
              </button>
            ))}
          </div>
        </div>

        <div className="w-full flex justify-between lg:flex-col lg:gap-4 bg-gray-100 dark:bg-gray-800 p-3 sm:p-4 lg:p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="text-center lg:text-left">
            <p className="text-xs md:text-base text-gray-500 uppercase font-bold tracking-wider mb-1">Moves</p>
            <p className="text-2xl sm:text-3xl font-bold">{moves}</p>
          </div>
          <div className="w-px h-10 bg-gray-300 dark:bg-gray-600 lg:hidden"></div>
          <div className="text-center lg:text-left">
            <p className="text-xs md:text-base text-gray-500 uppercase font-bold tracking-wider mb-1">Matches</p>
            <p className="text-2xl sm:text-3xl font-bold text-green-500">{matches} / {totalPairs}</p>
          </div>
        </div>

        {!isWon && (
          <button onClick={() => initGame()} className="mt-3 sm:mt-6 flex items-center justify-center gap-2 text-sm md:text-base text-gray-600 bg-gray-100 hover:bg-gray-200 dark:text-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 px-6 py-2 sm:py-3 rounded-xl transition w-full border border-gray-200 dark:border-gray-700">
            <RotateCcw className="w-4 h-4" />
            Restart Game
          </button>
        )}
      </div>

      </div>
    </div>
  );
}