"use client";

import { useState } from "react";

export default function ZombieFPS() {
  const [score, setScore] = useState(0);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 text-white min-h-[500px]">
      <h2 className="text-3xl font-bold text-red-500 mb-4">🧟 Zombie FPS (React Edition)</h2>
      <p className="mb-6">Click the button to shoot a zombie!</p>
      <button
        onClick={() => setScore((s) => s + 1)}
        className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg text-xl transition"
      >
        🔫 Shoot! (Score: {score})
      </button>
    </div>
  );
}