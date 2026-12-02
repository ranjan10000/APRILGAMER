import { Info, Gamepad2, Lightbulb, Brain, BookOpen } from "lucide-react";

export default function MemoryCardGameInfo() {
  return (
    <div className="mt-12 max-w-4xl mx-auto px-4 pb-16 space-y-12">
      
      {/* 1. ஹெடர் செக்ஷன் */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-center gap-2">
          <Brain className="w-8 h-8 text-pink-500" />
          Memory Card Game Guide
        </h2>
        <p className="text-gray-600 dark:text-gray-400">Train your brain and test your memory!</p>
      </div>

      {/* 2. கிரிட் செக்ஷன் (How to play, Controls, Tips) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* How to Play */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:border-pink-500/50 transition-colors">
          <div className="flex items-center gap-3 mb-5 border-b border-gray-200 dark:border-gray-800 pb-3">
            <div className="p-2 bg-pink-50 dark:bg-pink-900/30 rounded-lg">
              <Info className="w-6 h-6 text-pink-600 dark:text-pink-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">How to Play</h3>
          </div>
          <ul className="space-y-4">
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-400 flex items-center justify-center text-sm font-bold border border-pink-200 dark:border-pink-800">1</span>
              <span className="pt-0.5">Click any card to flip it over and reveal the emoji.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-400 flex items-center justify-center text-sm font-bold border border-pink-200 dark:border-pink-800">2</span>
              <span className="pt-0.5">Flip a second card. If both emojis match, they stay face up.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-400 flex items-center justify-center text-sm font-bold border border-pink-200 dark:border-pink-800">3</span>
              <span className="pt-0.5">If they don't match, they will flip back over after a short delay.</span>
            </li>
            <li className="flex gap-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-400 flex items-center justify-center text-sm font-bold border border-pink-200 dark:border-pink-800">4</span>
              <span className="pt-0.5">Try to find all pairs in the fewest moves possible to win!</span>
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
                <span className="text-gray-900 dark:text-white font-medium bg-gray-200 dark:bg-gray-800 px-3 py-1 rounded text-xs">Click / Tap to Flip</span>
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
              Start by flipping cards in a pattern (e.g., left to right, top to bottom) so it's easier to remember their locations. Try to memorize the position of each emoji as you reveal them. Don't just rely on luck!
            </p>
          </div>
          
        </div>
      </div>

      {/* 👇 3. புது செக்ஷன்: About Memory Card Game (SEO-க்காக) */}
      <div className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-pink-600 dark:text-pink-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">About Memory Card Game</h3>
        </div>
        <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          <p>
            The Memory Card Game, also known as Concentration, Match Match, or Pairs, is a classic card game that has been enjoyed by children and adults for generations. This free online version is designed to test and improve your short-term memory and cognitive skills.
          </p>
          <p>
            The objective of the game is to turn over pairs of matching cards. A deck of cards is laid face down on the board, and on each turn, you flip over two cards. If both cards match, they remain face up. If they do not match, they are turned back face down, and you must try to remember where they are for your next turn.
          </p>
          <p>
            Playing this game regularly can help enhance concentration, focus, and visual memory. It is an excellent brain-training exercise for people of all ages. With no downloads and no sign-ups, our online Memory Game is perfect for a quick mental workout or a fun break during the day.
          </p>
        </div>
      </div>

    </div>
  );
}