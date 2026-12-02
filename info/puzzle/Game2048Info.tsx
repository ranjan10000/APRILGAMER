import { Info, Gamepad2, Lightbulb, Trophy, BookOpen } from "lucide-react";

export default function Game2048Info() {
  return (
    <div className="mt-12 max-w-4xl mx-auto px-4 pb-16 space-y-12">
      
      {/* 1. ஹெடர் செக்ஷன் */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-center gap-2 transition-colors">
          <Trophy className="w-8 h-8 text-yellow-500 dark:text-yellow-400" />
          2048 Game Guide
        </h2>
        <p className="text-gray-600 dark:text-gray-400">Master the art of merging tiles and reach 2048!</p>
      </div>

      {/* 2. கிரிட் செக்ஷன் (How to play, Controls, Tips) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* How to Play */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-md dark:shadow-lg hover:border-cyan-500/50 dark:hover:border-cyan-500/30 transition-colors">
          <div className="flex items-center gap-3 mb-5 border-b border-gray-200 dark:border-gray-800 pb-3">
            <div className="p-2 bg-cyan-50 dark:bg-cyan-900/30 rounded-lg">
              <Info className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">How to Play</h3>
          </div>
          
          <ul className="space-y-4">
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 flex items-center justify-center text-sm font-bold border border-cyan-200 dark:border-cyan-800">1</span>
              <span className="pt-0.5">Use your arrow keys (or swipe on mobile) to move all tiles on the board.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 flex items-center justify-center text-sm font-bold border border-cyan-200 dark:border-cyan-800">2</span>
              <span className="pt-0.5">When two tiles with the same number touch, they merge into one!</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 flex items-center justify-center text-sm font-bold border border-cyan-200 dark:border-cyan-800">3</span>
              <span className="pt-0.5">After every move, a new tile (2 or 4) will appear in an empty spot.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 flex items-center justify-center text-sm font-bold border border-cyan-200 dark:border-cyan-800">4</span>
              <span className="pt-0.5">Try to reach the 2048 tile to win. Don't let the board fill up completely!</span>
            </li>
          </ul>
        </div>

        {/* Controls & Tips */}
        <div className="space-y-8">
          
          {/* Controls */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-md dark:shadow-lg hover:border-purple-500/50 dark:hover:border-purple-500/30 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
                <Gamepad2 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Controls</h3>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-950 p-3 rounded-lg border border-gray-200 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Desktop</span>
                <span className="text-gray-900 dark:text-white font-medium bg-gray-200 dark:bg-gray-800 px-3 py-1 rounded text-xs">Arrow Keys</span>
              </div>
              <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-950 p-3 rounded-lg border border-gray-200 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Mobile</span>
                <span className="text-gray-900 dark:text-white font-medium bg-gray-200 dark:bg-gray-800 px-3 py-1 rounded text-xs">Swipe Screen</span>
              </div>
            </div>
          </div>

          {/* Pro Tips */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-md dark:shadow-lg hover:border-yellow-500/50 dark:hover:border-yellow-500/30 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg">
                <Lightbulb className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Pro Tips</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Keep your largest tile in one corner. Build a chain of decreasing numbers next to it (e.g., 512, 256, 128, 64). Avoid moving the largest tile out of the corner!
            </p>
          </div>
          
        </div>
      </div>

      {/* 👇 3. புது செக்ஷன்: About 2048 (SEO-க்காக) */}
      <div className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">About 2048</h3>
        </div>
        <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          <p>
            2048 is a highly addictive sliding block puzzle game created by Italian web developer Gabriele Cirulli. The game's concept is simple yet challenging: you must slide numbered tiles on a 4x4 grid to combine them and create a tile with the number 2048.
          </p>
          <p>
            When two tiles with the same number touch, they merge into one, and their values are added together. For example, two 2s merge into a 4, two 4s merge into an 8, and so on. After every swipe or arrow key press, a new tile (either a 2 or a 4) appears in a random empty spot on the board.
          </p>
          <p>
            The challenge is to manage the limited space on the board while working towards the 2048 tile. It is a game of strategy, foresight, and a bit of luck. Our free online version lets you play the classic 2048 right in your browser, with no downloads or logins required.
          </p>
        </div>
      </div>

    </div>
  );
}