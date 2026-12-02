"use client";

import { useState, useEffect, useRef } from "react";
import { RotateCcw, Trophy, ChevronUp, ChevronDown } from "lucide-react";
import { sfx, unlockAudio } from "@/libs/audio";

const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 400;
const PADDLE_WIDTH = 10;
const PADDLE_HEIGHT = 80;
const BALL_RADIUS = 8;
const COMPUTER_SPEED = 5.5; // கொஞ்சம் ஈஸியா விளையாட
const INITIAL_BALL_SPEED = 5;

export default function PongGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [winner, setWinner] = useState<"Player" | "Computer" | null>(null);

  const gameState = useRef({
    playerY: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2,
    computerY: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2,
    ballX: CANVAS_WIDTH / 2,
    ballY: CANVAS_HEIGHT / 2,
    ballSpeedX: INITIAL_BALL_SPEED,
    ballSpeedY: INITIAL_BALL_SPEED,
    keys: { w: false, s: false, ArrowUp: false, ArrowDown: false },
  });

  const resetGame = () => {
    gameState.current = {
      playerY: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2,
      computerY: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2,
      ballX: CANVAS_WIDTH / 2,
      ballY: CANVAS_HEIGHT / 2,
      ballSpeedX: INITIAL_BALL_SPEED * (Math.random() > 0.5 ? 1 : -1),
      ballSpeedY: INITIAL_BALL_SPEED * (Math.random() > 0.5 ? 1 : -1),
      keys: { w: false, s: false, ArrowUp: false, ArrowDown: false },
    };
    setPlayerScore(0);
    setComputerScore(0);
    setGameOver(false);
    setWinner(null);
    setIsPlaying(true);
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

  // 👇 மவுஸ் மற்றும் டச் கண்ட்ரோல் (Mobile Touch)
  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isPlaying || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const pointerY = e.clientY - rect.top;
    
    // ஸ்க்ரீன் சைஸ்க்கு ஏத்த மாதிரி Scale பண்றோம்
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

    const gameLoop = () => {
      if (!isPlaying || gameOver) {
        ctx.fillStyle = "#111827";
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        return; 
      }

      const state = gameState.current;

      // 1. பிளேயர் பேடில் (கீபோர்டு)
      if (state.keys.w || state.keys.ArrowUp) state.playerY = Math.max(0, state.playerY - 7);
      if (state.keys.s || state.keys.ArrowDown) state.playerY = Math.min(CANVAS_HEIGHT - PADDLE_HEIGHT, state.playerY + 7);

      // 2. கம்ப்யூட்டர் AI
      const computerCenter = state.computerY + PADDLE_HEIGHT / 2;
      if (computerCenter < state.ballY - 10) {
        state.computerY = Math.min(CANVAS_HEIGHT - PADDLE_HEIGHT, state.computerY + COMPUTER_SPEED);
      } else if (computerCenter > state.ballY + 10) {
        state.computerY = Math.max(0, state.computerY - COMPUTER_SPEED);
      }

      // 3. பந்து நகர்தல்
      state.ballX += state.ballSpeedX;
      state.ballY += state.ballSpeedY;

      // 4. சுவற்றுல மோதுதல்
      if (state.ballY - BALL_RADIUS <= 0 || state.ballY + BALL_RADIUS >= CANVAS_HEIGHT) {
        state.ballSpeedY *= -1;
        state.ballY = Math.max(BALL_RADIUS, Math.min(state.ballY, CANVAS_HEIGHT - BALL_RADIUS));
        sfx.lock();
      }

      // 5. பிளேயர் பேடில் மோதுதல்
      if (
        state.ballX - BALL_RADIUS <= PADDLE_WIDTH + 10 &&
        state.ballY >= state.playerY &&
        state.ballY <= state.playerY + PADDLE_HEIGHT
      ) {
        state.ballSpeedX = Math.abs(state.ballSpeedX) * 1.05;
        state.ballSpeedY += (state.ballY - (state.playerY + PADDLE_HEIGHT / 2)) * 0.1;
        sfx.merge();
      }

      // 6. கம்ப்யூட்டர் பேடில் மோதுதல்
      if (
        state.ballX + BALL_RADIUS >= CANVAS_WIDTH - PADDLE_WIDTH - 10 &&
        state.ballY >= state.computerY &&
        state.ballY <= state.computerY + PADDLE_HEIGHT
      ) {
        state.ballSpeedX = -Math.abs(state.ballSpeedX) * 1.05;
        state.ballSpeedY += (state.ballY - (state.computerY + PADDLE_HEIGHT / 2)) * 0.1;
        sfx.merge();
      }

      // 7. ஸ்கோர் செக்
      if (state.ballX + BALL_RADIUS < 0) {
        setComputerScore((prev) => {
          const newScore = prev + 1;
          if (newScore >= 5) { setWinner("Computer"); setGameOver(true); setIsPlaying(false); }
          return newScore;
        });
        sfx.lose();
        state.ballX = CANVAS_WIDTH / 2;
        state.ballY = CANVAS_HEIGHT / 2;
        state.ballSpeedX = INITIAL_BALL_SPEED;
        state.ballSpeedY = INITIAL_BALL_SPEED;
      } else if (state.ballX - BALL_RADIUS > CANVAS_WIDTH) {
        setPlayerScore((prev) => {
          const newScore = prev + 1;
          if (newScore >= 5) { setWinner("Player"); setGameOver(true); setIsPlaying(false); }
          return newScore;
        });
        sfx.win();
        state.ballX = CANVAS_WIDTH / 2;
        state.ballY = CANVAS_HEIGHT / 2;
        state.ballSpeedX = -INITIAL_BALL_SPEED;
        state.ballSpeedY = INITIAL_BALL_SPEED;
      }

      // 8. வரைதல் (Rendering)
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
  }, [isPlaying, gameOver]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-2 sm:p-4 transition-colors overflow-hidden">
      
      <div className="w-full max-w-3xl flex flex-col items-center gap-2 sm:gap-4 h-full">
        
        {/* ஸ்கோர் போர்டு */}
        <div className="flex justify-between items-center w-full px-4 sm:px-6 py-2 sm:py-3 bg-gray-100 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm shrink-0">
          <div className="text-center w-1/3">
            <p className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider">You</p>
            <p className="text-2xl sm:text-4xl font-black text-cyan-600 dark:text-cyan-400">{playerScore}</p>
          </div>
          <div className="text-xs sm:text-sm font-bold text-gray-400 text-center w-1/3">FIRST TO 5</div>
          <div className="text-center w-1/3">
            <p className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider">Computer</p>
            <p className="text-2xl sm:text-4xl font-black text-red-500">{computerScore}</p>
          </div>
        </div>

        {/* 👇 கேம் கேன்வாஸ் (மொபைலுக்கு ஏத்த மாதிரி முழு அகலம்) */}
        <div className="relative w-full flex-1 min-h-[250px] max-h-[400px] bg-gray-900 rounded-xl overflow-hidden border-2 sm:border-4 border-gray-800 shadow-2xl touch-none">
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            className="w-full h-full block cursor-crosshair object-contain"
            onPointerMove={handlePointerMove}
            onPointerDown={handlePointerMove}
          />

          {/* தொடக்க / முடிவு திரை */}
          {(!isPlaying || gameOver) && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 p-4 text-center">
              {gameOver ? (
                <>
                  <Trophy className={`w-12 h-12 sm:w-16 sm:h-16 mb-2 sm:mb-4 ${winner === "Player" ? "text-yellow-400" : "text-gray-500"}`} />
                  <h2 className="text-2xl sm:text-4xl font-bold text-white mb-1 sm:mb-2">
                    {winner === "Player" ? "You Won! 🎉" : "Computer Won!"}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-400 mb-6">Final Score: {playerScore} - {computerScore}</p>
                </>
              ) : (
                <>
                  <h2 className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-2 sm:mb-4">Pong</h2>
                  <p className="text-xs sm:text-base text-gray-300 mb-6 max-w-sm">
                    Drag on screen or use <strong>W/S</strong> keys.
                  </p>
                </>
              )}
              
              <button
                onClick={() => { unlockAudio(); resetGame(); }}
                className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-6 sm:px-8 py-2 sm:py-3 rounded-xl shadow-lg transition transform hover:scale-105 flex items-center gap-2 text-sm sm:text-base"
              >
                <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
                {gameOver ? "Play Again" : "Start Game"}
              </button>
            </div>
          )}
        </div>

        {/* 👇 மொபைல் கண்ட்ரோல் பட்டன்கள் (Up/Down) */}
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