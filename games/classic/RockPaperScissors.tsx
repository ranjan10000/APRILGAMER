"use client";

import { useState, useEffect } from "react";
import { Hand, Scissors, FileText, RotateCcw } from "lucide-react";
import { sfx, unlockAudio } from "@/libs/audio"; // 👈 ஆடியோ இம்போர்ட்

type Choice = "rock" | "paper" | "scissors" | null;

export default function RockPaperScissors() {
  const [playerChoice, setPlayerChoice] = useState<Choice>(null);
  const [computerChoice, setComputerChoice] = useState<Choice>(null);
  const [result, setResult] = useState<string>("");
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipChoice, setFlipChoice] = useState<Choice>("rock");

  const choices: Choice[] = ["rock", "paper", "scissors"];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isFlipping) {
      interval = setInterval(() => {
        setFlipChoice(choices[Math.floor(Math.random() * 3)]);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isFlipping]);

  const playGame = (player: Choice) => {
    if (!player || isFlipping) return;
    
    unlockAudio(); // 👈 முதல் கிளிக்குக்கு ஆடியோவை ஆன் பண்ணு

    setPlayerChoice(player);
    setComputerChoice(null);
    setResult("");
    setIsFlipping(true);

    // 👇 ஷஃபிள் ஆரம்பிக்கும் போது ஒரு 'மூவ்' சவுண்ட்
    sfx.move();

    setTimeout(() => {
      const computer = choices[Math.floor(Math.random() * 3)];
      setComputerChoice(computer);
      setIsFlipping(false);

      if (player === computer) {
        setResult("It's a tie!");
        sfx.lock(); // டிரா ஆனா ஒரு சின்ன க்ளிக் சவுண்ட்
      } else if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
      ) {
        setResult("You win!");
        setPlayerScore((prev) => prev + 1);
        sfx.win(); // 👈 வின்னிங் சவுண்ட்
      } else {
        setResult("Computer wins!");
        setComputerScore((prev) => prev + 1);
        sfx.lose(); // 👈 தோல்வி சவுண்ட்
      }
    }, 1000);
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult("");
    setPlayerScore(0);
    setComputerScore(0);
    setIsFlipping(false);
  };

  const getIcon = (choice: Choice) => {
    if (choice === "rock") return <Hand className="w-12 h-12 text-orange-500" />;
    if (choice === "paper") return <FileText className="w-12 h-12 text-blue-500" />;
    if (choice === "scissors") return <Scissors className="w-12 h-12 text-red-500" />;
    return <div className="w-12 h-12 bg-gray-300 dark:bg-gray-700 rounded-full" />;
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-4 transition-colors">
      
      <div className="w-full max-w-md">
        {/* ஸ்கோர் போர்டு */}
        <div className="flex justify-between items-center bg-gray-100 dark:bg-gray-800 p-4 rounded-xl mb-8 border border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">You</p>
            <p className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">{playerScore}</p>
          </div>
          <div className="text-xl font-bold text-gray-400">VS</div>
          <div className="text-center">
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Computer</p>
            <p className="text-3xl font-bold text-red-500">{computerScore}</p>
          </div>
        </div>

        {/* கேம் ஏரியா */}
        <div className="flex justify-between items-center mb-8 px-4">
          
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center border-2 border-gray-200 dark:border-gray-700 shadow-inner">
              {playerChoice ? getIcon(playerChoice) : <span className="text-4xl text-gray-300 dark:text-gray-600">?</span>}
            </div>
            <span className="text-sm font-medium">You</span>
          </div>

          <div className="text-2xl font-bold text-gray-400 min-h-[40px] flex items-center justify-center w-24">
            {isFlipping ? (
              <span className="text-sm text-cyan-500 animate-pulse font-bold">...</span>
            ) : result ? (
              <span className={`px-2 py-1 rounded-lg text-sm text-center ${
                result === "You win!" ? "text-green-500 bg-green-50 dark:bg-green-900/20" :
                result === "Computer wins!" ? "text-red-500 bg-red-50 dark:bg-red-900/20" :
                "text-gray-500 bg-gray-100 dark:bg-gray-800"
              }`}>
                {result}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className={`w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center border-2 border-gray-200 dark:border-gray-700 shadow-inner transition-all duration-100 ${isFlipping ? 'scale-105 border-cyan-400 dark:border-cyan-500' : ''}`}>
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

        {/* பட்டன்கள் */}
        <div className="flex justify-center gap-4 mb-8">
          <button 
            disabled={isFlipping}
            onClick={() => playGame("rock")} 
            className="flex flex-col items-center p-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition border border-gray-200 dark:border-gray-700"
          >
            <Hand className="w-8 h-8 text-orange-500 mb-2" />
            <span className="text-sm font-bold">Rock</span>
          </button>
          
          <button 
            disabled={isFlipping}
            onClick={() => playGame("paper")} 
            className="flex flex-col items-center p-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition border border-gray-200 dark:border-gray-700"
          >
            <FileText className="w-8 h-8 text-blue-500 mb-2" />
            <span className="text-sm font-bold">Paper</span>
          </button>
          
          <button 
            disabled={isFlipping}
            onClick={() => playGame("scissors")} 
            className="flex flex-col items-center p-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition border border-gray-200 dark:border-gray-700"
          >
            <Scissors className="w-8 h-8 text-red-500 mb-2" />
            <span className="text-sm font-bold">Scissors</span>
          </button>
        </div>

        {/* ரீசெட் பட்டன் */}
        <div className="flex justify-center">
          <button onClick={resetGame} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 dark:hover:text-gray-300 transition">
            <RotateCcw className="w-4 h-4" />
            Reset Score
          </button>
        </div>
      </div>
    </div>
  );
}