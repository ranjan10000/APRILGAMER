import { Info, Gamepad2, Lightbulb, Dices, BookOpen } from "lucide-react";

export default function DiceRollInfo() {
  return (
    <div className="mt-12 max-w-4xl mx-auto px-4 pb-16 space-y-12">
      
      {/* 1. ஹெடர் செக்ஷன் */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-center gap-2">
          <Dices className="w-8 h-8 text-cyan-500" />
          Dice Roll Game Guide
        </h2>
        <p className="text-gray-600 dark:text-gray-400">Roll the virtual dice and test your luck in this classic probability game!</p>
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
              <span className="pt-0.5">Choose the number of dice you want to roll (from 1 to 6 dice) using the dropdown menu.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 flex items-center justify-center text-sm font-bold border border-cyan-200 dark:border-cyan-800">2</span>
              <span className="pt-0.5">Click the "Roll Dice" button to shake the virtual dice.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 flex items-center justify-center text-sm font-bold border border-cyan-200 dark:border-cyan-800">3</span>
              <span className="pt-0.5">The sum of all the dice is automatically added to your total score.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 flex items-center justify-center text-sm font-bold border border-cyan-200 dark:border-cyan-800">4</span>
              <span className="pt-0.5">Keep rolling to build up the highest score possible. Check your recent rolls in the history panel!</span>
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
                <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Roll Dice</span>
                <span className="text-gray-900 dark:text-white font-medium bg-gray-200 dark:bg-gray-800 px-3 py-1 rounded text-xs">Click / Tap</span>
              </div>
              <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-950 p-3 rounded-lg border border-gray-200 dark:border-gray-800">
                <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Change Dice</span>
                <span className="text-gray-900 dark:text-white font-medium bg-gray-200 dark:bg-gray-800 px-3 py-1 rounded text-xs">Dropdown Menu</span>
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
              When rolling two dice, the number 7 has the highest probability of appearing (6 out of 36 chances), while 2 and 12 are the rarest. If you want to test your luck, try rolling more dice at once to see how the probability curve changes!
            </p>
          </div>
          
        </div>
      </div>

      {/* 👇 3. புது செக்ஷன்: About Dice Roll (SEO-க்காக) */}
      <div className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">About the Dice Roll Game</h3>
        </div>
        <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          <p>
            The Dice Roll game is a free online virtual dice simulator that brings the classic tabletop experience to your browser. Whether you are playing a board game like Ludo, Monopoly, or Dungeons & Dragons, or just making a random decision, our virtual dice roller is always ready.
          </p>
          <p>
            Unlike physical dice, our online dice roller guarantees completely random results. You can choose to roll anywhere from one to six dice at the same time. The game automatically calculates the total sum of your rolls and keeps track of your score. The history panel on the side lets you review your previous rolls, so you never lose track of your luck.
          </p>
          <p>
            This game is perfect for testing probability, playing quick decision-making games, or just having fun. No downloads, no sign-ups—just click and roll!
          </p>
        </div>
      </div>

    </div>
  );
}