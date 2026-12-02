import { Info, Gamepad2, Lightbulb, Target } from "lucide-react";

export default function ZombieFPSInfo() {
  return (
    <div className="mt-12 max-w-4xl mx-auto px-4 pb-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-2">
          <Target className="w-8 h-8 text-red-500" />
          Zombie FPS Guide
        </h2>
        <p className="text-gray-400">Survive the undead and aim for the highest score!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* How to Play */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-lg hover:border-red-500/30 transition-colors">
          <div className="flex items-center gap-3 mb-5 border-b border-gray-800 pb-3">
            <div className="p-2 bg-red-900/30 rounded-lg">
              <Info className="w-6 h-6 text-red-400" />
            </div>
            <h3 className="text-xl font-bold text-white">How to Play</h3>
          </div>
          <ul className="space-y-4">
            <li className="flex gap-4 text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-red-950 text-red-400 flex items-center justify-center text-sm font-bold border border-red-800">1</span>
              <span className="pt-0.5">Click the 'Shoot' button to fire at the incoming zombies.</span>
            </li>
            <li className="flex gap-4 text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-red-950 text-red-400 flex items-center justify-center text-sm font-bold border border-red-800">2</span>
              <span className="pt-0.5">Each successful shot increases your score.</span>
            </li>
            <li className="flex gap-4 text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-red-950 text-red-400 flex items-center justify-center text-sm font-bold border border-red-800">3</span>
              <span className="pt-0.5">Be quick! The zombies are fast and relentless.</span>
            </li>
            <li className="flex gap-4 text-gray-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-red-950 text-red-400 flex items-center justify-center text-sm font-bold border border-red-800">4</span>
              <span className="pt-0.5">Try to beat your previous high score.</span>
            </li>
          </ul>
        </div>

        {/* Controls & Tips */}
        <div className="space-y-8">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-lg hover:border-purple-500/30 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-900/30 rounded-lg">
                <Gamepad2 className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Controls</h3>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center bg-gray-950 p-3 rounded-lg border border-gray-800">
                <span className="text-gray-400 text-sm">Action</span>
                <span className="text-white font-medium bg-gray-800 px-3 py-1 rounded text-xs">Left Click / Tap</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-lg hover:border-yellow-500/30 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-yellow-900/30 rounded-lg">
                <Lightbulb className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Pro Tips</h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Keep your cursor or finger ready on the button. The faster you click, the higher your score goes. Don't stop shooting!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}