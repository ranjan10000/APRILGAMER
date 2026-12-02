import { Info, Gamepad2, Lightbulb, Activity, BookOpen } from "lucide-react";

export default function PongGameInfo() {
  return (
    <div className="mt-12 max-w-4xl mx-auto px-4 pb-16 space-y-12">
      
      {/* 1. ஹெடர் செக்ஷன் */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-center gap-2">
          <Activity className="w-8 h-8 text-cyan-500" />
          Pong Game Guide
        </h2>
        <p className="text-gray-600 dark:text-gray-400">The classic retro arcade game that started it all!</p>
      </div>

      {/* 2. கிரிட் செக்ஷன் (How to play, Controls, Tips) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* How to Play */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:border-cyan-500/50 transition-colors">
          <div className="flex items-center gap-3 mb-5 border-b border-gray-200 dark:border-gray-800 pb-3">
            <div className="p-2 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg">
              <Info className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">How to Play</h3>
          </div>
          <ul className="space-y-4">
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 flex items-center justify-center text-sm font-bold border border-cyan-200 dark:border-cyan-800">1</span>
              <span className="pt-0.5">Control your paddle on the left side of the screen to hit the ball.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 flex items-center justify-center text-sm font-bold border border-cyan-200 dark:border-cyan-800">2</span>
              <span className="pt-0.5">The computer controls the right paddle. The ball speeds up every time it hits a paddle.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 flex items-center justify-center text-sm font-bold border border-cyan-200 dark:border-cyan-800">3</span>
              <span className="pt-0.5">Score a point when the ball passes the computer's paddle. The first to 5 points wins!</span>
            </li>
          </ul>
        </div>

        {/* Controls & Tips */}
        <div className="space-y-8">
          
          {/* Controls */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:border-purple-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
                <Gamepad2 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Controls</h3>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-950 p-3 rounded-lg border border-gray-200 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Keyboard</span>
                <span className="text-gray-900 dark:text-white font-medium bg-gray-200 dark:bg-gray-800 px-3 py-1 rounded text-xs">W / S or Up / Down</span>
              </div>
              <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-950 p-3 rounded-lg border border-gray-200 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Mouse</span>
                <span className="text-gray-900 dark:text-white font-medium bg-gray-200 dark:bg-gray-800 px-3 py-1 rounded text-xs">Move Pointer</span>
              </div>
            </div>
          </div>

          {/* Pro Tips */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:border-yellow-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg">
                <Lightbulb className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Pro Tips</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Hitting the ball with the edge of your paddle will give it a sharper angle, making it harder for the computer to return. Try to keep your paddle in the center but be ready to move quickly!
            </p>
          </div>
          
        </div>
      </div>

      {/* 👇 3. புது செக்ஷன்: About Pong (SEO-க்காக) */}
      <div className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">About Pong</h3>
        </div>
        <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          <p>
            Pong is one of the earliest arcade video games and a true pioneer in the gaming industry. Created by Allan Alcorn and released by Atari in 1972, it is a two-dimensional sports game that simulates table tennis. The player controls an in-game paddle by moving it vertically across the left or right side of the screen.
          </p>
          <p>
            In this free online version, you play against a computer-controlled opponent. The goal is simple: hit the ball back and forth, and score points when your opponent misses. As the rally goes on and the ball hits paddles, its speed increases, making the game progressively more challenging.
          </p>
          <p>
            Whether you are feeling nostalgic or experiencing this classic retro arcade game for the first time, our browser-based Pong is a perfect test of reflexes and hand-eye coordination. No downloads, no sign-ups—just pure, classic gaming!
          </p>
        </div>
      </div>

    </div>
  );
}