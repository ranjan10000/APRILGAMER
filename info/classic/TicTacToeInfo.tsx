import { Info, Gamepad2, Lightbulb, Grid3x3, BookOpen } from "lucide-react";

export default function TicTacToeInfo() {
  return (
    <div className="mt-12 max-w-4xl mx-auto px-4 pb-16 space-y-12">
      
      {/* 1. ஹெடர் செக்ஷன் */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-center gap-2">
          <Grid3x3 className="w-8 h-8 text-purple-500" />
          Tic Tac Toe Guide
        </h2>
        <p className="text-gray-600 dark:text-gray-400">The classic game of X and O. Get three in a row to win!</p>
      </div>

      {/* 2. கிரிட் செக்ஷன் (How to play, Controls, Tips) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* How to Play */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:border-purple-500/50 transition-colors">
          <div className="flex items-center gap-3 mb-5 border-b border-gray-200 dark:border-gray-800 pb-3">
            <div className="p-2 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
              <Info className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">How to Play</h3>
          </div>
          <ul className="space-y-4">
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400 flex items-center justify-center text-sm font-bold border border-purple-200 dark:border-purple-800">1</span>
              <span className="pt-0.5">The game is played on a 3x3 grid.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400 flex items-center justify-center text-sm font-bold border border-purple-200 dark:border-purple-800">2</span>
              <span className="pt-0.5">Player 1 is X, and Player 2 is O. Take turns placing your mark in an empty square.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400 flex items-center justify-center text-sm font-bold border border-purple-200 dark:border-purple-800">3</span>
              <span className="pt-0.5">The first player to get 3 of their marks in a row (up, down, across, or diagonally) wins!</span>
            </li>
          </ul>
        </div>

        {/* Controls & Tips */}
        <div className="space-y-8">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:border-purple-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                <Gamepad2 className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Controls</h3>
            </div>
            <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-950 p-3 rounded-lg border border-gray-200 dark:border-gray-800">
              <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Action</span>
              <span className="text-gray-900 dark:text-white font-medium bg-gray-200 dark:bg-gray-800 px-3 py-1 rounded text-xs">Click / Tap</span>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:border-yellow-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg">
                <Lightbulb className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Pro Tips</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Always try to take the center square first. It gives you the most opportunities to create a winning line. Also, block your opponent if they have two in a row!
            </p>
          </div>
        </div>

      </div>

      {/* 👇 3. புது செக்ஷன்: About Tic Tac Toe (SEO-க்காக) */}
      <div className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">About Tic Tac Toe</h3>
        </div>
        <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          <p>
            Tic Tac Toe, also known as Noughts and Crosses or Xs and Os, is one of the most popular and timeless paper-and-pencil games in the world. This free online version brings the classic 3x3 grid game directly to your browser. It is a game of strategy, logic, and anticipation.
          </p>
          <p>
            The rules are simple: two players take turns marking the spaces in a 3×3 grid with X or O. The player who succeeds in placing three of their marks in a horizontal, vertical, or diagonal row is the winner. Because the game is so easy to learn but hard to master, it is a favorite among kids, adults, and even mathematicians studying game theory.
          </p>
          <p>
            Play against a friend on the same device, or use it as a quick brain-training exercise. Our Tic Tac Toe requires no download and no registration, making it perfect for a quick break during the day.
          </p>
        </div>
      </div>

    </div>
  );
}