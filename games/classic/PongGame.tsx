"use client";

import { useState, useEffect, useRef } from "react";
import { RotateCcw, Trophy, ChevronUp, ChevronDown, Flame, Play } from "lucide-react";
import { sfx, unlockAudio } from "@/libs/audio";
import { useLocalStorage } from "@/components/useLocalStorage";

const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 400;
const PADDLE_WIDTH = 10;
const PADDLE_HEIGHT = 80;
const BALL_RADIUS = 8;
const COMPUTER_SPEED = 5.5;
const INITIAL_BALL_SPEED = 5;
const WIN_SCORE = 5;

export default function PongGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<"Player" | "Computer" | null>(null);

  // 👇 Match score um save aagum
  const [playerScore, setPlayerScore] = useLocalStorage("pong-player-score", 0);
  const [computerScore, setComputerScore] = useLocalStorage("pong-computer-score", 0);

  // 👇 Overall record
  const [wins, setWins] = useLocalStorage("pong-wins", 0);
  const [losses, setLosses] = useLocalStorage("pong-losses", 0);
  const [streak, setStreak] = useLocalStorage("pong-streak", 0);
  const [bestStreak, setBestStreak] = useLocalStorage("pong-best-streak", 0);

  // Game loop ku latest score (saved value la irundhu start aagum)
  const scoresRef = useRef({ p: playerScore, c: computerScore });

  const gameState = useRef({
    playerY: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2,
    computerY: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2,
    ballX: CANVAS_WIDTH / 2,
    ballY: CANVAS_HEIGHT / 2,
    ballSpeedX: INITIAL_BALL_SPEED,
    ballSpeedY: INITIAL_BALL_SPEED,
    keys: { w: false, s: false, ArrowUp: false, ArrowDown: false },
  });

  const matchFinished = playerScore >= WIN_SCORE || computerScore >= WIN_SCORE;
  const matchInProgress = !matchFinished && playerScore + computerScore > 0;

  const recordResult = (playerWon: boolean) => {
    if (playerWon) {
      setWins((prev) => prev + 1);
      setStreak((prev) => {
        const next = prev + 1;
        setBestStreak((best) => Math.max(best, next));
        return next;
      });
    } else {
      setLosses((prev) => prev + 1);
      setStreak(0);
    }
  };

  const startMatch = (resume: boolean) => {
    unlockAudio();

    if (!resume) {
      scoresRef.current = { p: 0, c: 0 };
      setPlayerScore(0);
      setComputerScore(0);
    }

    gameState.current = {
      playerY: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2,
      computerY: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2,
      ballX: CANVAS_WIDTH / 2,
      ballY: CANVAS_HEIGHT / 2,
      ballSpeedX: INITIAL_BALL_SPEED * (Math.random() > 0.5 ? 1 : -1),
      ballSpeedY: INITIAL_BALL_SPEED * (Math.random() > 0.5 ? 1 : -1),
      keys: { w: false, s: false, ArrowUp: false, ArrowDown: false },
    };
    setGameOver(false);
    setWinner(null);
    setIsPlaying(true);
  };

  const clearRecord = () => {
    setWins(0);
    setLosses(0);
    setStreak(0);
    setBestStreak(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["w", "s", "ArrowUp", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        if (gameState.current.keys.hasOwnProperty(e.key)) {
          gameState.current.keys[e.key as keyof typeof gameState.current.keys] = true;
        }
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (gameState.current.keys.hasOwnProperty(e.key)) {
        gameState.current.keys[e.key as keyof typeof gameState.current.keys] = false;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isPlaying || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const pointerY = e.clientY - rect.top;
    const scaleY = CANVAS_HEIGHT / rect.height;
    let newY = pointerY * scaleY - PADDLE_HEIGHT / 2;
    newY = Math.max(0, Math.min(newY, CANVAS_HEIGHT - PADDLE_HEIGHT));
    gameState.current.playerY = newY;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let finished = false;

    const finishMatch = (playerWon: boolean) => {
      if (finished) return;
      finished = true;
      setWinner(playerWon ? "Player" : "Computer");
      setGameOver(true);
      setIsPlaying(false);
      recordResult(playerWon);
    };

    const gameLoop = () => {
      if (!isPlaying || gameOver) {
        ctx.fillStyle = "#111827";
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        return;
      }

      const state = gameState.current;

      if (state.keys.w || state.keys.ArrowUp)
        state.playerY = Math.max(0, state.playerY - 7);
      if (state.keys.s || state.keys.ArrowDown)
        state.playerY = Math.min(CANVAS_HEIGHT - PADDLE_HEIGHT, state.playerY + 7);

      const computerCenter = state.computerY + PADDLE_HEIGHT / 2;
      if (computerCenter < state.ballY - 10) {
        state.computerY = Math.min(CANVAS_HEIGHT - PADDLE_HEIGHT, state.computerY + COMPUTER_SPEED);
      } else if (computerCenter > state.ballY + 10) {
        state.computerY = Math.max(0, state.computerY - COMPUTER_SPEED);
      }

      state.ballX += state.ballSpeedX;
      state.ballY += state.ballSpeedY;

      if (state.ballY - BALL_RADIUS <= 0 || state.ballY + BALL_RADIUS >= CANVAS_HEIGHT) {
        state.ballSpeedY *= -1;
        state.ballY = Math.max(BALL_RADIUS, Math.min(state.ballY, CANVAS_HEIGHT - BALL_RADIUS));
        sfx.lock();
      }

      if (
        state.ballX - BALL_RADIUS <= PADDLE_WIDTH + 10 &&
        state.ballY >= state.playerY &&
        state.ballY <= state.playerY + PADDLE_HEIGHT
      ) {
        state.ballSpeedX = Math.abs(state.ballSpeedX) * 1.05;
        state.ballSpeedY += (state.ballY - (state.playerY + PADDLE_HEIGHT / 2)) * 0.1;
        sfx.merge();
      }

      if (
        state.ballX + BALL_RADIUS >= CANVAS_WIDTH - PADDLE_WIDTH - 10 &&
        state.ballY >= state.computerY &&
        state.ballY <= state.computerY + PADDLE_HEIGHT
      ) {
        state.ballSpeedX = -Math.abs(state.ballSpeedX) * 1.05;
        state.ballSpeedY += (state.ballY - (state.computerY + PADDLE_HEIGHT / 2)) * 0.1;
        sfx.merge();
      }

      // Score check (scoresRef la irundhu, storage ku state vazhiya save aagum)
      if (state.ballX + BALL_RADIUS < 0) {
        scoresRef.current.c += 1;
        setComputerScore(scoresRef.current.c);
        sfx.lose();
        state.ballX = CANVAS_WIDTH / 2;
        state.ballY = CANVAS_HEIGHT / 2;
        state.ballSpeedX = INITIAL_BALL_SPEED;
        state.ballSpeedY = INITIAL_BALL_SPEED;
        if (scoresRef.current.c >= WIN_SCORE) {
          finishMatch(false);
          return;
        }
      } else if (state.ballX - BALL_RADIUS > CANVAS_WIDTH) {
        scoresRef.current.p += 1;
        setPlayerScore(scoresRef.current.p);
        sfx.win();
        state.ballX = CANVAS_WIDTH / 2;
        state.ballY = CANVAS_HEIGHT / 2;
        state.ballSpeedX = -INITIAL_BALL_SPEED;
        state.ballSpeedY = INITIAL_BALL_SPEED;
        if (scoresRef.current.p >= WIN_SCORE) {
          finishMatch(true);
          return;
        }
      }

      ctx.fillStyle = "#111827";
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      ctx.strokeStyle = "#374151";
      ctx.setLineDash([5, 15]);
      ctx.beginPath();
      ctx.moveTo(CANVAS_WIDTH / 2, 0);
      ctx.lineTo(CANVAS_WIDTH / 2, CANVAS_HEIGHT);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "#22d3ee";
      ctx.fillRect(10, state.playerY, PADDLE_WIDTH, PADDLE_HEIGHT);

      ctx.fillStyle = "#ef4444";
      ctx.fillRect(CANVAS_WIDTH - PADDLE_WIDTH - 10, state.computerY, PADDLE_WIDTH, PADDLE_HEIGHT);

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(state.ballX, state.ballY, BALL_RADIUS, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    animationFrameId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animationFrameId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, gameOver]);

  const btnPrimary =
    "bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-6 sm:px-8 py-2 sm:py-3 rounded-xl shadow-lg transition transform hover:scale-105 flex items-center gap-2 text-sm sm:text-base";
  const btnSecondary =
    "bg-gray-700 hover:bg-gray-600 text-white font-bold px-6 sm:px-8 py-2 sm:py-3 rounded-xl shadow-lg transition flex items-center gap-2 text-sm sm:text-base";

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-2 sm:p-4 transition-colors overflow-hidden">
      <div className="w-full max-w-3xl flex flex-col items-center gap-2 sm:gap-4 h-full">
        {/* Score board */}
        <div className="flex justify-between items-center w-full px-4 sm:px-6 py-2 sm:py-3 bg-gray-100 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm shrink-0">
          <div className="text-center w-1/3">
            <p className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider">You</p>
            <p className="text-2xl sm:text-4xl font-black text-cyan-600 dark:text-cyan-400">{playerScore}</p>
          </div>
          <div className="text-xs sm:text-sm font-bold text-gray-400 text-center w-1/3">
            FIRST TO {WIN_SCORE}
          </div>
          <div className="text-center w-1/3">
            <p className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider">Computer</p>
            <p className="text-2xl sm:text-4xl font-black text-red-500">{computerScore}</p>
          </div>
        </div>

        {/* Canvas */}
        <div className="relative w-full flex-1 min-h-[250px] max-h-[400px] bg-gray-900 rounded-xl overflow-hidden border-2 sm:border-4 border-gray-800 shadow-2xl touch-none">
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            className="w-full h-full block cursor-crosshair object-contain"
            onPointerMove={handlePointerMove}
            onPointerDown={handlePointerMove}
          />

          {(!isPlaying || gameOver) && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 p-4 text-center">
              {matchFinished ? (
                <>
                  <Trophy
                    className={`w-12 h-12 sm:w-16 sm:h-16 mb-2 sm:mb-4 ${
                      playerScore > computerScore ? "text-yellow-400" : "text-gray-500"
                    }`}
                  />
                  <h2 className="text-2xl sm:text-4xl font-bold text-white mb-1 sm:mb-2">
                    {playerScore > computerScore ? "You Won! 🎉" : "Computer Won!"}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-400 mb-4">
                    Final Score: {playerScore} - {computerScore}
                  </p>
                </>
              ) : matchInProgress ? (
                <>
                  <h2 className="text-2xl sm:text-4xl font-bold text-cyan-400 mb-2">Match Paused</h2>
                  <p className="text-sm sm:text-base text-gray-300 mb-4">
                    Score: {playerScore} - {computerScore}
                  </p>
                </>
              ) : (
                <>
                  <h2 className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-2 sm:mb-4">Pong</h2>
                  <p className="text-xs sm:text-base text-gray-300 mb-4 max-w-sm">
                    Drag on screen or use <strong>W/S</strong> keys.
                  </p>
                </>
              )}

              {/* Saved record */}
              <div className="flex items-center gap-4 text-xs sm:text-sm text-gray-300 mb-5">
                <span>W: <b className="text-green-400">{wins}</b></span>
                <span>L: <b className="text-red-400">{losses}</b></span>
                <span className="flex items-center gap-1">
                  <Flame className="w-4 h-4 text-orange-400" />
                  Streak: <b className="text-orange-400">{streak}</b>
                </span>
                <span>Best: <b className="text-yellow-400">{bestStreak}</b></span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                {matchInProgress && (
                  <button onClick={() => startMatch(true)} className={btnPrimary}>
                    <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                    Continue
                  </button>
                )}
                <button
                  onClick={() => startMatch(false)}
                  className={matchInProgress ? btnSecondary : btnPrimary}
                >
                  <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
                  {matchInProgress ? "New Match" : matchFinished ? "Play Again" : "Start Game"}
                </button>
              </div>

              {(wins > 0 || losses > 0) && (
                <button
                  onClick={clearRecord}
                  className="mt-4 text-xs text-gray-400 hover:text-red-400 transition"
                >
                  Reset record
                </button>
              )}
            </div>
          )}
        </div>

        {/* Mobile controls */}
        {isPlaying && (
          <div className="flex gap-2 sm:gap-4 w-full max-w-[600px] mt-1 sm:mt-2 shrink-0">
            <button
              className="flex-1 py-3 sm:py-4 bg-gray-200 dark:bg-gray-800 rounded-xl font-bold text-gray-700 dark:text-gray-300 flex justify-center items-center active:bg-cyan-600 active:text-white transition-colors touch-none"
              onPointerDown={(e) => { e.preventDefault(); gameState.current.keys.w = true; }}
              onPointerUp={(e) => { e.preventDefault(); gameState.current.keys.w = false; }}
              onPointerLeave={(e) => { e.preventDefault(); gameState.current.keys.w = false; }}
            >
              <ChevronUp className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>
            <button
              className="flex-1 py-3 sm:py-4 bg-gray-200 dark:bg-gray-800 rounded-xl font-bold text-gray-700 dark:text-gray-300 flex justify-center items-center active:bg-cyan-600 active:text-white transition-colors touch-none"
              onPointerDown={(e) => { e.preventDefault(); gameState.current.keys.s = true; }}
              onPointerUp={(e) => { e.preventDefault(); gameState.current.keys.s = false; }}
              onPointerLeave={(e) => { e.preventDefault(); gameState.current.keys.s = false; }}
            >
              <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}