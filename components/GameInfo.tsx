"use client";

import dynamic from "next/dynamic";

// தனித்தனி ஃபைல்களை Dynamic-ஆ லோட் பண்றோம்
const Game2048Info = dynamic(() => import("@/info/puzzle/Game2048Info"));
const ZombieFPSInfo = dynamic(() => import("@/info/action/ZombieFPSInfo"));
const TicTacToeInfo = dynamic(() => import("@/info/classic/TicTacToeInfo"));
const RockPaperScissorsInfo = dynamic(() => import("@/info/classic/RockPaperScissorsInfo"));
const MemoryCardGameInfo = dynamic(() => import("@/info/puzzle/MemoryCardGameInfo"));
const CoinFlipInfo = dynamic(() => import("@/info/classic/CoinFlipInfo")); 
const DiceRollInfo = dynamic(() => import("@/info/classic/DiceRollInfo"));
const PongGameInfo = dynamic(() => import("@/info/classic/PongGameInfo")); 



interface GameInfoProps {
  gameId: string;
}

export default function GameInfo({ gameId }: GameInfoProps) {
  // எந்த கேமுக்கு எந்த இன்ஃபோன்னு இங்க மேப் பண்றோம்
  switch (gameId) {
    case "2048":
      return <Game2048Info />;
    case "zombie-fps":
      return <ZombieFPSInfo />;
    case "tic-tac-toe":
      return <TicTacToeInfo />;
    case "rock-paper-scissors":
      return <RockPaperScissorsInfo />;
    case "memory-card-game":
      return <MemoryCardGameInfo />;
    case "coin-flip":
      return <CoinFlipInfo />;
    case "dice-roll":
      return <DiceRollInfo />;
    case "pong-game":
      return <PongGameInfo />;
    default:
      return null;
  }
}