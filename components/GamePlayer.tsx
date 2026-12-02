"use client";

import dynamic from "next/dynamic";

const ZombieFPS = dynamic(() => import("@/games/action/ZombieFPS"));
const Game2048 = dynamic(() => import("@/games/puzzle/Game2048"));
const TicTacToe = dynamic(() => import("@/games/classic/TicTacToe"));
const RockPaperScissors = dynamic(() => import("@/games/classic/RockPaperScissors")); 
const MemoryCardGame = dynamic(() => import("@/games/puzzle/MemoryCardGame"))
const CoinFlip = dynamic(() => import("@/games/classic/CoinFlip"));
const DiceRoll = dynamic(() => import("@/games/classic/DiceRoll"));
const PongGame = dynamic(() => import("@/games/classic/PongGame"));


export default function GamePlayer({
  gameId,
  title,
}: {
  gameId: string;
  title: string;
}) {
  const renderGame = () => {
    switch (gameId) {
      case "zombie-fps":
        return <ZombieFPS />;
      case "2048": // 
        return <Game2048 />;
      case "tic-tac-toe":
        return <TicTacToe />;
      case "rock-paper-scissors":
        return <RockPaperScissors />;
      case "memory-card-game":
        return <MemoryCardGame />;
      case "coin-flip":
        return <CoinFlip />;
      case "dice-roll": 
        return <DiceRoll />;
      case "pong-game":
        return <PongGame />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <p className="text-xl font-bold mb-2">Game Not Found</p>
          </div>
        );
    }
  };

  return (
    // 👇 h-full, w-full கொடுத்து, absolute inset-0 மூலமா ஸ்க்ரீனை முழுசா பிடிக்கும்
    <div className="absolute inset-0 w-full h-full bg-black overflow-hidden flex flex-col">
      {renderGame()}
    </div>
  );
}