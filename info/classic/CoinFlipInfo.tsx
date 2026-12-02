import { Info, Gamepad2, Lightbulb, Coins, BookOpen } from "lucide-react";

export default function CoinFlipInfo() {
  return (
    <div className="mt-12 max-w-4xl mx-auto px-4 pb-16 space-y-12">
      
      {/* 1. ஹெடர் செக்ஷன் */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-center gap-2">
          <Coins className="w-8 h-8 text-yellow-500" />
          Coin Flip Guide
        </h2>
        <p className="text-gray-600 dark:text-gray-400">Test your luck with a classic game of Heads or Tails!</p>
      </div>

      {/* 2. கிரிட் செக்ஷன் (How to play, Controls, Tips) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* How to Play */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:border-yellow-500/50 transition-colors">
          <div className="flex items-center gap-3 mb-5 border-b border-gray-200 dark:border-gray-800 pb-3">
            <div className="p-2 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg">
              <Info className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">How to Play</h3>
          </div>
          <ul className="space-y-4">
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-400 flex items-center justify-center text-sm font-bold border border-yellow-200 dark:border-yellow-800">1</span>
              <span className="pt-0.5">Choose either <strong>Heads</strong> or <strong>Tails</strong> by clicking one of the buttons.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-400 flex items-center justify-center text-sm font-bold border border-yellow-200 dark:border-yellow-800">2</span>
              <span className="pt-0.5">The virtual coin will flip in the air with a spinning animation.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-400 flex items-center justify-center text-sm font-bold border border-yellow-200 dark:border-yellow-800">3</span>
              <span className="pt-0.5">If the coin lands on your choice, you win a point. If not, the computer wins!</span>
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
                <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Action</span>
                <span className="text-gray-900 dark:text-white font-medium bg-gray-200 dark:bg-gray-800 px-3 py-1 rounded text-xs">Click / Tap</span>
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
              This game is entirely based on chance! There is no strategy to predict a truly random coin flip. However, remember that probability says it will land on Heads 50% of the time and Tails 50% of the time. Just pick your favorite and test your luck!
            </p>
          </div>
          
        </div>
      </div>

      {/* 👇 3. புது செக்ஷன்: About Coin Flip (SEO-க்காக) */}
      <div className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">About Coin Flip</h3>
        </div>
        <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          <p>
            The Coin Flip, also known as Heads or Tails, is the simplest and most universal game of chance. For centuries, people have used a flipped coin to settle disputes, make random decisions, or start sports matches. This free online Coin Flip simulator brings that classic experience to your screen.
          </p>
          <p>
            Our virtual coin uses a true random number generator to ensure fair results every time. The probability of landing on Heads is exactly 50%, and the same goes for Tails. Whether you are deciding who pays for dinner, who goes first in a game, or you just want to test your luck, our online coin toss is always ready.
          </p>
          <p>
            No need to carry a physical coin in your pocket. Simply pick Heads or Tails, click the button, and watch the 3D animation spin. It is fast, free, and works perfectly on both mobile and desktop devices.
          </p>
        </div>
      </div>

    </div>
  );
}