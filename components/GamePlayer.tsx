"use client";

import dynamic from "next/dynamic";

function GameLoading() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white dark:bg-gray-900">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-600 border-t-transparent" />
    </div>
  );
}

const ZombieFPS = dynamic(() => import("@/games/action/ZombieFPS"), {
  ssr: false,
  loading: GameLoading,
});
const Game2048 = dynamic(() => import("@/games/puzzle/Game2048"), {
  ssr: false,
  loading: GameLoading,
});
const TicTacToe = dynamic(() => import("@/games/classic/TicTacToe"), {
  ssr: false,
  loading: GameLoading,
});
const RockPaperScissors = dynamic(
  () => import("@/games/classic/RockPaperScissors"),
  { ssr: false, loading: GameLoading }
);
const MemoryCardGame = dynamic(() => import("@/games/puzzle/MemoryCardGame"), {
  ssr: false,
  loading: GameLoading,
});
const CoinFlip = dynamic(() => import("@/games/classic/CoinFlip"), {
  ssr: false,
  loading: GameLoading,
});
const DiceRoll = dynamic(() => import("@/games/classic/DiceRoll"), {
  ssr: false,
  loading: GameLoading,
});
const PongGame = dynamic(() => import("@/games/classic/PongGame"), {
  ssr: false,
  loading: GameLoading,
});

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
      case "2048":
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
    <div
      className="absolute inset-0 w-full h-full bg-black overflow-hidden flex flex-col"
      aria-label={title}
    >
      {renderGame()}
    </div>
  );
}