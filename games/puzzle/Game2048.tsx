"use client";

import { useState, useEffect, useCallback } from "react";
import { sfx, unlockAudio } from "@/libs/audio"; // 👈 ஆடியோ இம்போர்ட்

type Board = number[][];

const getEmptyBoard = (): Board => [
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];

const addRandomTile = (board: Board): Board => {
  const newBoard = board.map((row) => [...row]);
  const emptyCells = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (newBoard[r][c] === 0) emptyCells.push({ r, c });
    }
  }
  if (emptyCells.length > 0) {
    const { r, c } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    newBoard[r][c] = Math.random() < 0.9 ? 2 : 4;
  }
  return newBoard;
};

export default function Game2048() {
  const [board, setBoard] = useState<Board>(getEmptyBoard());
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const initGame = useCallback(() => {
    let newBoard = getEmptyBoard();
    newBoard = addRandomTile(newBoard);
    newBoard = addRandomTile(newBoard);
    setBoard(newBoard);
    setScore(0);
    setGameOver(false);
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameOver) return;
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        unlockAudio(); // 👈 முதல் கீ அழுத்தும்போது ஆடியோவை ஆன் பண்ணு
        move(e.key);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  const slide = (row: number[]): { newRow: number[]; addedScore: number } => {
    let newRow = row.filter((val) => val !== 0);
    let addedScore = 0;

    for (let i = 0; i < newRow.length - 1; i++) {
      if (newRow[i] === newRow[i + 1]) {
        newRow[i] *= 2;
        addedScore += newRow[i];
        newRow[i + 1] = 0;
        i++;
      }
    }

    newRow = newRow.filter((val) => val !== 0);
    while (newRow.length < 4) {
      newRow.push(0);
    }
    return { newRow, addedScore };
  };

  const move = (direction: string) => {
    let newBoard = board.map((row) => [...row]);
    let newScore = score;
    let moved = false;
    let didMerge = false; // 👈 சவுண்ட் சேர்ப்பதுக்கு புது வேரியபிள்

    const rotate = (b: Board): Board => b[0].map((_, i) => b.map((row) => row[i]).reverse());

    let rotations = 0;
    if (direction === "ArrowUp") rotations = 1;
    if (direction === "ArrowRight") rotations = 2;
    if (direction === "ArrowDown") rotations = 3;

    for (let i = 0; i < rotations; i++) newBoard = rotate(newBoard);

    for (let r = 0; r < 4; r++) {
      const { newRow, addedScore } = slide(newBoard[r]);
      if (newBoard[r].join(",") !== newRow.join(",")) moved = true;
      if (addedScore > 0) didMerge = true; // 👈 மெர்ஜ் ஆனதா செக் பண்றோம்
      newBoard[r] = newRow;
      newScore += addedScore;
    }

    for (let i = 0; i < (4 - rotations) % 4; i++) newBoard = rotate(newBoard);

    if (moved) {
      // 👇 நகர்ந்தா 'மூவ்' சவுண்ட்
      sfx.move();
      
      // 👇 மெர்ஜ் ஆனா 'மெர்ஜ்' சவுண்ட்
      if (didMerge) {
        sfx.merge();
      }

      newBoard = addRandomTile(newBoard);
      setBoard(newBoard);
      setScore(newScore);
      checkGameOver(newBoard);
    }
  };

  const checkGameOver = (b: Board) => {
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (b[r][c] === 0) return;
        if (c < 3 && b[r][c] === b[r][c + 1]) return;
        if (r < 3 && b[r][c] === b[r + 1][c]) return;
      }
    }
    sfx.gameOver(); // 👈 கேம் ஓவர் சவுண்ட்
    setGameOver(true);
  };

  const getTileColor = (val: number) => {
    const colors: Record<number, string> = {
      0: "bg-gray-200 dark:bg-gray-800 text-transparent",
      2: "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white",
      4: "bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white",
      8: "bg-orange-300 dark:bg-orange-400 text-white",
      16: "bg-orange-400 dark:bg-orange-500 text-white",
      32: "bg-orange-500 dark:bg-orange-600 text-white",
      64: "bg-red-500 text-white",
      128: "bg-yellow-400 text-white",
      256: "bg-yellow-500 text-white",
      512: "bg-yellow-600 text-white",
      1024: "bg-purple-500 text-white",
      2048: "bg-purple-600 text-white",
    };
    return colors[val] || "bg-black text-white";
  };

  return (
    <div className="w-full h-full flex flex-col lg:flex-row items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-4 transition-colors duration-300 gap-6 lg:gap-12 overflow-auto">
      
      {/* =========================================
          LEFT SIDE: GAME BOARD (கேம் போர்டு)
          ========================================= */}
      <div className="relative bg-gray-200 dark:bg-gray-800 p-2 md:p-3 rounded-xl transition-colors duration-300 shadow-inner order-2 lg:order-1 shrink-0">
        <div className="grid grid-cols-4 gap-2 md:gap-3 w-[80vw] max-w-[380px] aspect-square">
          {board.map((row, r) =>
            row.map((val, c) => (
              <div
                key={`${r}-${c}`}
                className={`w-full h-full flex items-center justify-center text-xl sm:text-2xl md:text-3xl font-bold rounded-lg transition-all duration-100 ${getTileColor(
                  val
                )}`}
              >
                {val !== 0 ? val : ""}
              </div>
            ))
          )}
        </div>

        {gameOver && (
          <div className="absolute inset-0 bg-white/80 dark:bg-black/80 flex flex-col items-center justify-center rounded-xl backdrop-blur-sm z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-red-500 mb-2">Game Over!</h3>
            <p className="text-gray-900 dark:text-white mb-4 text-lg">Score: {score}</p>
            <button
              onClick={initGame}
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-6 py-2 rounded-xl shadow-lg transition"
            >
              Try Again
            </button>
          </div>
        )}
      </div>

      {/* =========================================
          RIGHT SIDE: SCORE & CONTROLS (ஸ்கோர்)
          ========================================= */}
      <div className="flex flex-col items-center lg:items-start gap-4 w-full lg:w-auto order-1 lg:order-2 shrink-0">
        <div className="text-center lg:text-left">
          <h2 className="text-4xl md:text-5xl font-bold text-cyan-600 dark:text-cyan-400">2048</h2>
          <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mt-2 max-w-[250px] mx-auto lg:mx-0">
            Merge tiles to reach 2048!
          </p>
        </div>
        
        {/* ஸ்கோர் போர்டு */}
        <div className="bg-gray-100 dark:bg-gray-800 px-6 py-3 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm w-full max-w-[250px] text-center lg:text-left">
          <span className="text-xs text-gray-500 dark:text-gray-400 block font-semibold tracking-wider">SCORE</span>
          <span className="text-3xl font-bold">{score}</span>
        </div>

        {/* New Game பட்டன் */}
        <button
          onClick={initGame}
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-6 py-3 rounded-xl transition w-full max-w-[250px] shadow-md hover:shadow-lg"
        >
          New Game
        </button>
      </div>

    </div>
  );
}