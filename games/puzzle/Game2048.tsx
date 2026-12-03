"use client";

import { useEffect, useCallback, useRef } from "react";
import { sfx, unlockAudio } from "@/libs/audio";
import { useLocalStorage } from "@/components/useLocalStorage";

type Board = number[][];
type Direction = "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight";

const getEmptyBoard = (): Board => [
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];

const isBoardEmpty = (b: Board): boolean => b.every((row) => row.every((v) => v === 0));

const addRandomTile = (board: Board): Board => {
  const newBoard = board.map((row) => [...row]);
  const emptyCells: { r: number; c: number }[] = [];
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
  while (newRow.length < 4) newRow.push(0);
  return { newRow, addedScore };
};

// clockwise rotation
const rotate = (b: Board): Board =>
  b[0].map((_, i) => b.map((row) => row[i]).reverse());

const isGameOver = (b: Board): boolean => {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (b[r][c] === 0) return false;
      if (c < 3 && b[r][c] === b[r][c + 1]) return false;
      if (r < 3 && b[r][c] === b[r + 1][c]) return false;
    }
  }
  return true;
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

export default function Game2048() {
  // Persisted: the game resumes exactly where you left it after a refresh
  const [board, setBoard] = useLocalStorage<Board>("2048-board", getEmptyBoard());
  const [score, setScore] = useLocalStorage("2048-score", 0);
  const [gameOver, setGameOver] = useLocalStorage("2048-game-over", false);
  const containerRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const initGame = () => {
    let newBoard = getEmptyBoard();
    newBoard = addRandomTile(newBoard);
    newBoard = addRandomTile(newBoard);
    setBoard(newBoard);
    setScore(0);
    setGameOver(false);
  };

  // Start a fresh game only if there's no saved one
  useEffect(() => {
    if (isBoardEmpty(board)) initGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const move = useCallback(
    (direction: Direction) => {
      if (gameOver) return;

      let newBoard = board.map((row) => [...row]);
      let newScore = score;
      let moved = false;
      let didMerge = false;

      let rotations = 0;
      if (direction === "ArrowUp") rotations = 3;
      if (direction === "ArrowRight") rotations = 2;
      if (direction === "ArrowDown") rotations = 1;

      for (let i = 0; i < rotations; i++) newBoard = rotate(newBoard);

      for (let r = 0; r < 4; r++) {
        const { newRow, addedScore } = slide(newBoard[r]);
        if (newBoard[r].join(",") !== newRow.join(",")) moved = true;
        if (addedScore > 0) didMerge = true;
        newBoard[r] = newRow;
        newScore += addedScore;
      }

      for (let i = 0; i < (4 - rotations) % 4; i++) newBoard = rotate(newBoard);

      if (moved) {
        try {
          if (didMerge) sfx.merge();
          else sfx.move();
        } catch {}

        newBoard = addRandomTile(newBoard);
        setBoard(newBoard);
        setScore(newScore);

        if (isGameOver(newBoard)) {
          try {
            sfx.gameOver();
          } catch {}
          setGameOver(true);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [board, score, gameOver]
  );

  // Latest move function for the touch listener
  const moveRef = useRef(move);
  useEffect(() => {
    moveRef.current = move;
  }, [move]);

  // Keyboard (desktop)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        try {
          unlockAudio();
        } catch {}
        move(e.key as Direction);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [move]);

  // Touch swipe (mobile) - only when the touch starts on the board
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;

    let start: { x: number; y: number } | null = null;
    let handled = false;
    const THRESHOLD = 24;

    const insideGame = (target: EventTarget | null) =>
      target instanceof Node && el.contains(target);

    const getDirection = (dx: number, dy: number): Direction =>
      Math.abs(dx) > Math.abs(dy)
        ? dx > 0
          ? "ArrowRight"
          : "ArrowLeft"
        : dy > 0
        ? "ArrowDown"
        : "ArrowUp";

    const onStart = (e: TouchEvent) => {
      if (!insideGame(e.target)) {
        start = null;
        return;
      }
      const t = e.touches[0];
      start = { x: t.clientX, y: t.clientY };
      handled = false;
      try {
        unlockAudio();
      } catch {}
    };

    const onMove = (e: TouchEvent) => {
      if (!start) return;
      e.preventDefault(); // block scroll / pull-to-refresh while swiping on board
      if (handled) return;
      const t = e.touches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < THRESHOLD) return;
      handled = true;
      moveRef.current(getDirection(dx, dy));
    };

    const onEnd = (e: TouchEvent) => {
      // If touchmove never fired (fast flick), handle it here
      if (start && !handled && e.changedTouches[0]) {
        const t = e.changedTouches[0];
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        if (Math.max(Math.abs(dx), Math.abs(dy)) >= THRESHOLD) {
          moveRef.current(getDirection(dx, dy));
        }
      }
      start = null;
      handled = false;
    };

    const onCancel = () => {
      start = null;
      handled = false;
    };

    const opts = { capture: true };
    window.addEventListener("touchstart", onStart, { ...opts, passive: true });
    window.addEventListener("touchmove", onMove, { ...opts, passive: false });
    window.addEventListener("touchend", onEnd, opts);
    window.addEventListener("touchcancel", onCancel, opts);

    // No page bounce / pull-to-refresh while the game is open
    const prevOverscroll = document.documentElement.style.overscrollBehavior;
    document.documentElement.style.overscrollBehavior = "none";

    return () => {
      window.removeEventListener("touchstart", onStart, opts);
      window.removeEventListener("touchmove", onMove, opts);
      window.removeEventListener("touchend", onEnd, opts);
      window.removeEventListener("touchcancel", onCancel, opts);
      document.documentElement.style.overscrollBehavior = prevOverscroll;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[100dvh] lg:min-h-0 flex flex-col lg:flex-row items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-4 transition-colors duration-300 gap-5 lg:gap-12 overflow-hidden"
    >
      {/* SCORE & CONTROLS */}
      <div className="flex flex-col items-center lg:items-start gap-3 w-full lg:w-auto order-1 lg:order-2 shrink-0">
        <div className="text-center lg:text-left">
          <h2 className="text-4xl md:text-5xl font-bold text-cyan-600 dark:text-cyan-400">
            2048
          </h2>
          <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mt-1 max-w-[260px] mx-auto lg:mx-0">
            Swipe anywhere to move tiles. Reach 2048!
          </p>
        </div>

        <div className="flex gap-3 w-full max-w-[380px] lg:max-w-[250px] lg:flex-col">
          <div className="flex-1 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm text-center lg:text-left">
            <span className="text-xs text-gray-500 dark:text-gray-400 block font-semibold tracking-wider">
              SCORE
            </span>
            <span className="text-2xl md:text-3xl font-bold">{score}</span>
          </div>

          <button
            onClick={initGame}
            className="flex-1 bg-cyan-600 hover:bg-cyan-500 active:scale-95 text-white font-bold px-4 py-2 rounded-xl transition shadow-md"
          >
            New Game
          </button>
        </div>
      </div>

      {/* GAME BOARD */}
      <div
        ref={boardRef}
        style={{
          touchAction: "none",
          WebkitUserSelect: "none",
          userSelect: "none",
        }}
        className="relative bg-gray-200 dark:bg-gray-800 p-2 md:p-3 rounded-xl transition-colors duration-300 shadow-inner order-2 lg:order-1 shrink-0"
      >
        <div className="grid grid-cols-4 gap-2 md:gap-3 w-[88vw] max-w-[400px] aspect-square">
          {board.map((row, r) =>
            row.map((val, c) => (
              <div
                key={`${r}-${c}`}
                className={`w-full h-full flex items-center justify-center text-2xl sm:text-3xl font-bold rounded-lg transition-all duration-100 ${getTileColor(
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
            <h3 className="text-2xl md:text-3xl font-bold text-red-500 mb-2">
              Game Over!
            </h3>
            <p className="text-gray-900 dark:text-white mb-4 text-lg">
              Score: {score}
            </p>
            <button
              onClick={initGame}
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-6 py-2 rounded-xl shadow-lg transition"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}