"use client";

import { useState, useEffect } from "react";
import { RotateCcw, Trophy } from "lucide-react";
import { sfx, unlockAudio } from "@/libs/audio";

type Card = {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
};

// 👇 நிறைய எமோஜிகள் (புது கேம் ஆரம்பிக்கும் போது ரேண்டமா தேர்ந்தெடுக்கும்)
const EMOJI_POOL = [
  "🐶", "🐱", "🦊", "🐻", "🐼", "🐨", "🦁", "🐮", "🐷", "🐸", 
  "🐵", "🐔", "🐧", "🦄", "🐝", "🦋", "🐢", "🐙", "🦖", "🦕",
  "🍎", "🍌", "🍇", "🍉", "🍓", "🍒", "🍑", "🍍", "🥥", "🥝",
  "⚽", "🏀", "🏈", "⚾", "🎾", "🏐", "🏉", "🎱", "🏓", "🏸",
  "🚗", "🚕", "🚌", "🚑", "🚒", "🚓", "🏎️", "🚀", "✈️", "🚁",
  "🔥", "⭐", "🌈", "☀️", "🌙", "⚡", "❄️", "💧", "💎", "🎈"
];

export default function MemoryCardGame() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  
  // கேம் தொடங்கும் போது எத்தனை ஜோடிகள் வேணும்?
  const TOTAL_PAIRS = 8; 

  const initGame = () => {
    // 1. எமோஜி பூல-ல இருந்து ரேண்டமா 8 எமோஜிகளை தேர்ந்தெடுக்கணும்
    const shuffledPool = [...EMOJI_POOL].sort(() => Math.random() - 0.5);
    const selectedEmojis = shuffledPool.slice(0, TOTAL_PAIRS);

    // 2. அந்த 8 எமோஜிகளை டபுள் பண்ணி (ஜோடி), மறுபடி ஷஃபிள் பண்ணணும்
    const deck = [...selectedEmojis, ...selectedEmojis]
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

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (index: number) => {
    if (isLocked || cards[index].isFlipped || cards[index].isMatched) return;

    unlockAudio(); 

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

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
        
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[firstIndex].isMatched = true;
          matchedCards[secondIndex].isMatched = true;
          
          setCards(matchedCards);
          setFlippedIndices([]);
          setIsLocked(false);
          
          setMatches((prev) => {
            const newMatches = prev + 1;
            // 👇 எல்லா ஜோடிகளும் மேட்ச் ஆகிடுச்சா? (TOTAL_PAIRS-க்கு பதிலா TOTAL_PAIRS)
            if (newMatches === TOTAL_PAIRS) {
              setIsWon(true);
              sfx.win(); 
            }
            return newMatches;
          });
        }, 500);
      } else {
        sfx.move();
        
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[firstIndex].isFlipped = false;
          resetCards[secondIndex].isFlipped = false;
          
          setCards(resetCards);
          setFlippedIndices([]);
          setIsLocked(false);
        }, 800);
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col lg:flex-row items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-4 transition-colors overflow-auto gap-8 lg:gap-16">
      
      {/* வலது பக்கம் - கேம் போர்டு */}
      <div className="relative w-full max-w-md lg:order-2 shrink-0">
        <div className="grid grid-cols-4 gap-2 md:gap-3">
          {cards.map((card, index) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(index)}
              disabled={isLocked}
              className={`aspect-square flex items-center justify-center text-3xl md:text-4xl rounded-xl transition-all duration-300 transform border-2 shadow-sm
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
            <p className="text-gray-600 dark:text-gray-400 mb-6">Completed in {moves} moves.</p>
            <button
              onClick={initGame}
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-8 py-3 rounded-xl shadow-lg transition flex items-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              Play Again
            </button>
          </div>
        )}
      </div>

      {/* இடது பக்கம் - ஸ்கோர் & பட்டன்கள் */}
      <div className="w-full max-w-md lg:max-w-xs flex flex-col items-center lg:items-start lg:order-1 shrink-0">
        <div className="text-center lg:text-left mb-6">
          <h2 className="text-4xl font-bold text-cyan-600 dark:text-cyan-400">Memory Game</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Find all the matching pairs!</p>
        </div>

        <div className="w-full flex justify-between lg:flex-col lg:gap-4 bg-gray-100 dark:bg-gray-800 p-4 lg:p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="text-center lg:text-left">
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Moves</p>
            <p className="text-3xl font-bold">{moves}</p>
          </div>
          <div className="w-px h-10 bg-gray-300 dark:bg-gray-600 lg:hidden"></div>
          <div className="text-center lg:text-left">
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Matches</p>
            <p className="text-3xl font-bold text-green-500">{matches} / {TOTAL_PAIRS}</p>
          </div>
        </div>

        {!isWon && (
          <button onClick={initGame} className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 dark:text-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 px-6 py-3 rounded-xl transition w-full border border-gray-200 dark:border-gray-700">
            <RotateCcw className="w-4 h-4" />
            Restart Game
          </button>
        )}
      </div>

    </div>
  );
}