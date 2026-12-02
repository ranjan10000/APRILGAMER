import { Info, Gamepad2, Lightbulb, Hand, BookOpen } from "lucide-react";

export default function RockPaperScissorsInfo() {
  return (
    <div className="mt-12 max-w-4xl mx-auto px-4 pb-16 space-y-12">
      
      {/* 1. ஹெடர் செக்ஷன் */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-center gap-2">
          <Hand className="w-8 h-8 text-orange-500" />
          Rock Paper Scissors Guide
        </h2>
        <p className="text-gray-600 dark:text-gray-400">The ultimate game of chance and quick decisions!</p>
      </div>

      {/* 2. கிரிட் செக்ஷன் (How to play, Controls, Tips) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* How to Play */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:border-orange-500/50 transition-colors">
          <div className="flex items-center gap-3 mb-5 border-b border-gray-200 dark:border-gray-800 pb-3">
            <div className="p-2 bg-orange-50 dark:bg-orange-900/30 rounded-lg">
              <Info className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">How to Play</h3>
          </div>
          <ul className="space-y-4">
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-400 flex items-center justify-center text-sm font-bold border border-orange-200 dark:border-orange-800">1</span>
              <span className="pt-0.5">Choose Rock, Paper, or Scissors by clicking one of the buttons.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-400 flex items-center justify-center text-sm font-bold border border-orange-200 dark:border-orange-800">2</span>
              <span className="pt-0.5">The computer will randomly choose its move at the same time.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-400 flex items-center justify-center text-sm font-bold border border-orange-200 dark:border-orange-800">3</span>
              <span className="pt-0.5">Rock crushes Scissors, Scissors cuts Paper, and Paper covers Rock. If both choose the same, it's a tie!</span>
            </li>
          </ul>
        </div>

        {/* Controls & Tips */}
        <div className="space-y-8">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:border-orange-500/50 transition-colors">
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
              There is no strategy to win Rock Paper Scissors against a computer using true randomness. However, some players believe that humans tend to choose "Rock" first. So, choosing "Paper" on your first move might give you an edge against a human opponent!
            </p>
          </div>
        </div>

      </div>

      {/* 👇 3. புது செக்ஷன்: About Rock Paper Scissors (SEO-க்காக) */}
      <div className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-orange-600 dark:text-orange-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">About Rock Paper Scissors</h3>
        </div>
        <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          <p>
            Rock Paper Scissors (also known as RPS, Roshambo, or Rochambeau) is a hand game usually played between two people. It is one of the most well-known methods for settling disputes or making random choices. This free online version lets you play RPS against a computer in your browser instantly.
          </p>
          <p>
            The game has a simple set of rules that creates a perfect circular hierarchy: Rock crushes Scissors, Scissors cuts Paper, and Paper covers Rock. Because each choice beats one option and loses to another, the game relies heavily on psychology, luck, and quick decision-making.
          </p>
          <p>
            Whether you are using it as a fun decision-maker for daily tasks or just want to pass the time, our online Rock Paper Scissors is the perfect quick-play game. No downloads, no sign-ups—just click and play!
          </p>
        </div>
      </div>

    </div>
  );
}