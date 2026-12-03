"use client";

import { useState } from "react";
import { RotateCcw, Coins, Crown, Star, Trash2, History } from "lucide-react";
import { sfx, unlockAudio } from "@/libs/audio";
import { useLocalStorage } from "@/components/useLocalStorage";

type Choice = "heads" | "tails" | null;
type Result = "heads" | "tails" | null;

type HistoryItem = {
  id: number;
  playerChoice: "heads" | "tails";
  result: "heads" | "tails";
  won: boolean;
  timestamp: number; // localStorage la Date string aagidum, so number
};

const MAX_HISTORY = 50;

export default function CoinFlip() {
  const [playerChoice, setPlayerChoice] = useState<Choice>(null);
  const [result, setResult] = useState<Result>(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [message, setMessage] = useState("");

  // 👇 Refresh pannaalum pogaadha data
  const [playerScore, setPlayerScore] = useLocalStorage("coinflip-player", 0);
  const [computerScore, setComputerScore] = useLocalStorage(
    "coinflip-computer",
    0
  );
  const [history, setHistory] = useLocalStorage<HistoryItem[]>(
    "coinflip-history",
    []
  );

  const flipCoin = (choice: "heads" | "tails") => {
    if (isFlipping) return;

    unlockAudio();

    setPlayerChoice(choice);
    setResult(null);
    setMessage("");
    setIsFlipping(true);

    sfx.lock();

    setTimeout(() => {
      const outcome: "heads" | "tails" = Math.random() < 0.5 ? "heads" : "tails";
      setResult(outcome);
      setIsFlipping(false);

      const won = choice === outcome;

      if (won) {
        setMessage("You won!");
        setPlayerScore((prev) => prev + 1);
        sfx.fanfare();
      } else {
        setMessage("You lost!");
        setComputerScore((prev) => prev + 1);
        sfx.lose();
      }

      const newItem: HistoryItem = {
        id: Date.now(),
        playerChoice: choice,
        result: outcome,
        won,
        timestamp: Date.now(),
      };

      setHistory((prev) => [newItem, ...prev].slice(0, MAX_HISTORY));
    }, 1500);
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setResult(null);
    setIsFlipping(false);
    setMessage("");
    setPlayerScore(0);
    setComputerScore(0);
    setHistory([]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const renderCoin = () => {
    if (isFlipping) {
      return <Coins className="w-24 h-24 text-yellow-500 animate-spin" />;
    }

    if (result === "heads") {
      return (
        <div className="flex flex-col items-center justify-center gap-0.5 select-none">
          <Crown className="w-10 h-10 text-yellow-900" strokeWidth={2.5} />
          <span
            className="text-5xl font-black text-yellow-900 leading-none"
            style={{ textShadow: "0 2px 0 rgba(255,255,255,0.6)" }}
          >
            H
          </span>
          <span className="text-[10px] font-bold text-yellow-900 uppercase tracking-widest">
            HEADS
          </span>
        </div>
      );
    }

    if (result === "tails") {
      return (
        <div className="flex flex-col items-center justify-center gap-0.5 select-none">
          <Star
            className="w-10 h-10 text-yellow-900 fill-yellow-700"
            strokeWidth={2.5}
          />
          <span
            className="text-5xl font-black text-yellow-900 leading-none"
            style={{ textShadow: "0 2px 0 rgba(255,255,255,0.6)" }}
          >
            T
          </span>
          <span className="text-[10px] font-bold text-yellow-900 uppercase tracking-widest">
            TAILS
          </span>
        </div>
      );
    }

    return <Coins className="w-24 h-24 text-gray-400 dark:text-gray-500" />;
  };

  const formatTime = (ts: number) =>
    new Date(ts).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

  return (
    <div className="w-full h-full overflow-y-auto bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-4 transition-colors">
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start py-4">
        {/* ═══════════ LEFT: GAME ═══════════ */}
        <div className="w-full flex flex-col items-center">
          {/* Score Board */}
          <div className="w-full flex justify-between items-center bg-gray-100 dark:bg-gray-800 p-4 rounded-xl mb-6 border border-gray-200 dark:border-gray-700">
            <div className="text-center w-1/3">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">
                You
              </p>
              <p className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">
                {playerScore}
              </p>
            </div>
            <div className="text-xl font-bold text-gray-400 w-1/3 text-center">
              VS
            </div>
            <div className="text-center w-1/3">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">
                Computer
              </p>
              <p className="text-3xl font-bold text-red-500">{computerScore}</p>
            </div>
          </div>

          {/* Coin Display */}
          <div className="relative w-40 h-40 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 dark:from-yellow-500 dark:to-yellow-700 shadow-xl border-4 border-yellow-200 dark:border-yellow-800 flex items-center justify-center mb-6 transition-all duration-300 perspective-1000">
            <div
              className={`w-full h-full rounded-full bg-yellow-400 dark:bg-yellow-600 flex items-center justify-center border-2 border-yellow-300 dark:border-yellow-500 shadow-inner transition-transform duration-300 ${
                isFlipping ? "animate-flip" : ""
              }`}
            >
              {renderCoin()}
            </div>
          </div>

          {/* Message */}
          <div className="h-8 mb-4">
            {message && (
              <p
                className={`text-xl font-bold ${
                  message === "You won!" ? "text-green-500" : "text-red-500"
                }`}
              >
                {message}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 w-full justify-center">
            <button
              onClick={() => flipCoin("heads")}
              disabled={isFlipping}
              className={`flex-1 py-4 rounded-xl font-bold text-lg border-2 transition-all ${
                playerChoice === "heads" && !isFlipping
                  ? "bg-cyan-600 border-cyan-600 text-white"
                  : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-cyan-500 hover:text-cyan-500 text-gray-700 dark:text-gray-300"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              Heads
            </button>
            <button
              onClick={() => flipCoin("tails")}
              disabled={isFlipping}
              className={`flex-1 py-4 rounded-xl font-bold text-lg border-2 transition-all ${
                playerChoice === "tails" && !isFlipping
                  ? "bg-cyan-600 border-cyan-600 text-white"
                  : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-cyan-500 hover:text-cyan-500 text-gray-700 dark:text-gray-300"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              Tails
            </button>
          </div>

          {/* Reset */}
          <div className="flex justify-center mt-6">
            <button
              onClick={resetGame}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 dark:hover:text-gray-300 transition"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Score
            </button>
          </div>
        </div>

        {/* ═══════════ RIGHT: HISTORY ═══════════ */}
        <div className="w-full lg:sticky lg:top-6">
          <div className="w-full bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
            {/* History Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-gray-500" />
                <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  History
                </h3>
                <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full font-bold">
                  {history.length}
                </span>
              </div>
              {history.length > 0 && (
                <button
                  onClick={clearHistory}
                  className="flex items-center gap-1 text-xs text-red-500 hover:text-red-600 font-semibold transition"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear
                </button>
              )}
            </div>

            {/* History List */}
            {history.length === 0 ? (
              <div className="w-full py-16 text-center text-sm text-gray-400 dark:text-gray-500">
                <History className="w-10 h-10 mx-auto mb-3 opacity-40" />
                No flips yet.
                <br />
                Start playing! 🎲
              </div>
            ) : (
              <div className="max-h-[300px] lg:max-h-[500px] overflow-y-auto space-y-2 pr-1">
                {history.map((item, index) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg border text-sm ${
                      item.won
                        ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                        : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-400 w-7">
                        #{history.length - index}
                      </span>
                      <span
                        className={`font-bold text-xs ${
                          item.won
                            ? "text-green-600 dark:text-green-400"
                            : "text-red-600 dark:text-red-400"
                        }`}
                      >
                        {item.won ? "WIN" : "LOSS"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-gray-600 dark:text-gray-400">
                        You:{" "}
                        <span className="font-bold uppercase">
                          {item.playerChoice === "heads" ? "H" : "T"}
                        </span>
                      </span>
                      <span className="text-gray-400">→</span>
                      <span className="text-gray-600 dark:text-gray-400">
                        Coin:{" "}
                        <span className="font-bold uppercase">
                          {item.result === "heads" ? "H" : "T"}
                        </span>
                      </span>
                    </div>

                    <span className="text-[10px] text-gray-400 dark:text-gray-500 hidden sm:inline">
                      {formatTime(item.timestamp)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}