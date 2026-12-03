"use client";

import { useState, useEffect, useRef } from "react";
import { Hand, Scissors, FileText, RotateCcw, Trophy } from "lucide-react";
import { sfx, unlockAudio } from "@/libs/audio";
import { useLocalStorage } from "@/components/useLocalStorage";

type Pick = "rock" | "paper" | "scissors";
type Choice = Pick | null;

const CHOICES: Pick[] = ["rock", "paper", "scissors"];
const BEST_OF_OPTIONS = [1, 3, 5, 7];

export default function RockPaperScissors() {
  // Persisted data (survives refresh)
  const [playerScore, setPlayerScore] = useLocalStorage("rps-player-score", 0);
  const [computerScore, setComputerScore] = useLocalStorage("rps-computer-score", 0);
  const [playerChoice, setPlayerChoice] = useLocalStorage<Choice>("rps-player-choice", null);
  const [computerChoice, setComputerChoice] = useLocalStorage<Choice>("rps-computer-choice", null);
  const [result, setResult] = useLocalStorage<string>("rps-result", "");
  const [bestOf, setBestOf] = useLocalStorage("rps-best-of", 3);

  // Temporary state (not saved)
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipChoice, setFlipChoice] = useState<Choice>("rock");

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Wins needed to take the match: best of 3 -> 2, best of 5 -> 3, etc.
  const winsNeeded = Math.ceil(bestOf / 2);

  // Derived from scores, so it survives refresh automatically
  const matchWinner: "player" | "computer" | null =
    playerScore >= winsNeeded ? "player" : computerScore >= winsNeeded ? "computer" : null;

  const roundsPlayed = playerScore + computerScore;
  const currentRound = Math.min(roundsPlayed + 1, bestOf);
  // Can only change the match length before the first round of a match
  const canChangeBestOf = roundsPlayed === 0 && !isFlipping;

  useEffect(() => {
    if (!isFlipping) return;
    const interval = setInterval(() => {
      setFlipChoice(CHOICES[Math.floor(Math.random() * 3)]);
    }, 100);
    return () => clearInterval(interval);
  }, [isFlipping]);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const playGame = (player: Pick) => {
    if (isFlipping || matchWinner) return;

    unlockAudio();

    setPlayerChoice(player);
    setComputerChoice(null);
    setResult("");
    setIsFlipping(true);

    sfx.move();

    timeoutRef.current = setTimeout(() => {
      const computer = CHOICES[Math.floor(Math.random() * 3)];
      setComputerChoice(computer);
      setIsFlipping(false);

      if (player === computer) {
        // Tie: round is replayed, no point given
        setResult("It's a tie!");
        sfx.lock();
      } else if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
      ) {
        setResult("You win!");
        setPlayerScore((prev) => prev + 1);
        sfx.win();
      } else {
        setResult("Computer wins!");
        setComputerScore((prev) => prev + 1);
        sfx.lose();
      }
    }, 1000);
  };

  const resetGame = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult("");
    setPlayerScore(0);
    setComputerScore(0);
    setIsFlipping(false);
  };

  const getIcon = (choice: Choice, size = "w-12 h-12") => {
    if (choice === "rock") return <Hand className={`${size} text-orange-500`} />;
    if (choice === "paper") return <FileText className={`${size} text-blue-500`} />;
    if (choice === "scissors") return <Scissors className={`${size} text-red-500`} />;
    return <div className="w-12 h-12 bg-gray-300 dark:bg-gray-700 rounded-full" />;
  };

  const btnClass =
    "flex flex-col items-center justify-center gap-1.5 py-3 px-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition border border-gray-200 dark:border-gray-700 w-full";

  return (
    <div className="w-full h-full flex flex-col items-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-4 transition-colors overflow-y-auto">
      <div className="w-full max-w-md my-auto pt-2 flex flex-col gap-4">
        {/* Match length selector */}
        <div className="flex items-center justify-center gap-2">
          <span className="text-xs text-gray-500 font-bold tracking-wider mr-1">Best of</span>
          {BEST_OF_OPTIONS.map((n) => (
            <button
              key={n}
              disabled={!canChangeBestOf}
              onClick={() => setBestOf(n)}
              className={`w-9 h-9 rounded-lg text-sm font-bold border transition disabled:cursor-not-allowed flex items-center justify-center ${
                bestOf === n
                  ? "bg-cyan-600 text-white border-cyan-600"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50"
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        {/* Score board — 3 equal columns, items centered */}
        <div className="grid grid-cols-3 items-center bg-gray-100 dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="flex flex-col items-center">
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">You</p>
            <p className="text-3xl font-bold text-cyan-600 dark:text-cyan-400 leading-tight">
              {playerScore}
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="text-xl font-bold text-gray-400 leading-tight">VS</div>
            <p className="text-xs text-gray-500 mt-1 text-center whitespace-nowrap">
              {matchWinner ? "Match over" : `Round ${currentRound} of ${bestOf}`}
            </p>
            <p className="text-xs text-gray-400">First to {winsNeeded}</p>
          </div>

          <div className="flex flex-col items-center">
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Computer</p>
            <p className="text-3xl font-bold text-red-500 leading-tight">{computerScore}</p>
          </div>
        </div>

        {/* Match result banner */}
        <div className="min-h-[40px] flex items-center justify-center">
          {matchWinner && (
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm ${
                matchWinner === "player"
                  ? "text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/20"
                  : "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20"
              }`}
            >
              <Trophy className="w-4 h-4" />
              {matchWinner === "player"
                ? `You won the match ${playerScore}-${computerScore}!`
                : `Computer won the match ${computerScore}-${playerScore}`}
            </div>
          )}
        </div>

        {/* Game area — 3 equal columns, vertically centered */}
        <div className="grid grid-cols-3 items-center gap-2">
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center border-2 border-gray-200 dark:border-gray-700 shadow-inner">
              {playerChoice ? (
                getIcon(playerChoice)
              ) : (
                <span className="text-4xl text-gray-300 dark:text-gray-600">?</span>
              )}
            </div>
            <span className="text-sm font-medium">You</span>
          </div>

          <div className="flex items-center justify-center min-h-[96px]">
            {isFlipping ? (
              <span className="text-sm text-cyan-500 animate-pulse font-bold">...</span>
            ) : result ? (
              <span
                className={`px-2 py-1 rounded-lg text-sm text-center leading-tight ${
                  result === "You win!"
                    ? "text-green-500 bg-green-50 dark:bg-green-900/20"
                    : result === "Computer wins!"
                    ? "text-red-500 bg-red-50 dark:bg-red-900/20"
                    : "text-gray-500 bg-gray-100 dark:bg-gray-800"
                }`}
              >
                {result}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col items-center gap-2">
            <div
              className={`w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center border-2 border-gray-200 dark:border-gray-700 shadow-inner transition-all duration-100 ${
                isFlipping ? "scale-105 border-cyan-400 dark:border-cyan-500" : ""
              }`}
            >
              {isFlipping ? (
                getIcon(flipChoice)
              ) : computerChoice ? (
                getIcon(computerChoice)
              ) : (
                <span className="text-4xl text-gray-300 dark:text-gray-600">?</span>
              )}
            </div>
            <span className="text-sm font-medium">Computer</span>
          </div>
        </div>

        {/* Buttons — equal width, grid */}
        <div className="grid grid-cols-3 gap-3">
          <button
            disabled={isFlipping || !!matchWinner}
            onClick={() => playGame("rock")}
            className={btnClass}
          >
            <Hand className="w-8 h-8 text-orange-500" />
            <span className="text-sm font-bold">Rock</span>
          </button>

          <button
            disabled={isFlipping || !!matchWinner}
            onClick={() => playGame("paper")}
            className={btnClass}
          >
            <FileText className="w-8 h-8 text-blue-500" />
            <span className="text-sm font-bold">Paper</span>
          </button>

          <button
            disabled={isFlipping || !!matchWinner}
            onClick={() => playGame("scissors")}
            className={btnClass}
          >
            <Scissors className="w-8 h-8 text-red-500" />
            <span className="text-sm font-bold">Scissors</span>
          </button>
        </div>

        {/* Reset / New match */}
        <div className="flex justify-center">
          <button
            onClick={resetGame}
            className={
              matchWinner
                ? "flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-bold transition"
                : "flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 dark:hover:text-gray-300 transition"
            }
          >
            <RotateCcw className="w-4 h-4" />
            {matchWinner ? "New Match" : "Reset Score"}
          </button>
        </div>
      </div>
    </div>
  );
}