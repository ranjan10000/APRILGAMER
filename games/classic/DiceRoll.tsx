"use client";

import { useState, useRef, useEffect } from "react";
import { RotateCcw, Dices, Trophy, History } from "lucide-react";
import { sfx, unlockAudio } from "@/libs/audio";
import { useLocalStorage } from "@/components/useLocalStorage";

const DICE_DOTS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

type DiceValue = 1 | 2 | 3 | 4 | 5 | 6;
type HistoryItem = {
  id: number;
  diceValues: DiceValue[];
  sum: number;
  label: string;
};

const randomDice = (count: number): DiceValue[] =>
  Array.from(
    { length: count },
    () => (Math.floor(Math.random() * 6) + 1) as DiceValue
  );

export default function DiceRoll() {
  // 👇 Refresh pannaalum pogaadha data
  const [numDice, setNumDice] = useLocalStorage<number>("diceroll-num", 2);
  const [diceValues, setDiceValues] = useLocalStorage<DiceValue[]>(
    "diceroll-values",
    [1, 1]
  );
  const [totalScore, setTotalScore] = useLocalStorage("diceroll-score", 0);
  const [rollCount, setRollCount] = useLocalStorage("diceroll-rolls", 0);
  const [history, setHistory] = useLocalStorage<HistoryItem[]>(
    "diceroll-history",
    []
  );

  // 👇 Temporary state (save aagaadhu)
  const [isRolling, setIsRolling] = useState(false);
  const [rollingValues, setRollingValues] = useState<DiceValue[] | null>(null);
  const [message, setMessage] = useState("Roll the dice to start!");

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Unmount aana timers clean pannum
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Storage la count mismatch irundha safe fallback
  const savedValues: DiceValue[] =
    diceValues.length === numDice
      ? diceValues
      : (Array(numDice).fill(1) as DiceValue[]);

  // Rolling pothu animation values, illana saved values
  const displayValues = rollingValues ?? savedValues;

  const handleDiceCountChange = (count: number) => {
    if (isRolling) return;
    setNumDice(count);
    setDiceValues(Array(count).fill(1) as DiceValue[]);
    setTotalScore(0);
    setRollCount(0);
    setHistory([]);
    setMessage(`Ready to roll ${count} dice!`);
  };

  const rollDice = () => {
    if (isRolling) return;
    unlockAudio();
    setIsRolling(true);
    setMessage("Rolling...");
    sfx.diceRoll();

    intervalRef.current = setInterval(() => {
      setRollingValues(randomDice(numDice));
    }, 100);

    timeoutRef.current = setTimeout(() => {
      if (intervalRef.current) clearInterval(intervalRef.current);

      const finalValues = randomDice(numDice);
      setRollingValues(null);
      setDiceValues(finalValues); // 👈 final result mattum save aagum
      setIsRolling(false);
      setRollCount((prev) => prev + 1);

      const sum = finalValues.reduce((a, b) => a + b, 0);
      setTotalScore((prev) => prev + sum);

      let resultLabel = "";
      const allSame = finalValues.every((val) => val === finalValues[0]);

      if (allSame) {
        if (finalValues[0] === 6) {
          resultLabel = "All Sixes! 🎉";
          sfx.win();
        } else {
          resultLabel = "All Match!";
          sfx.sparkle();
        }
      } else if (numDice === 2 && (sum === 7 || sum === 11)) {
        resultLabel = "Lucky Sum!";
        sfx.sparkle();
      } else if (numDice === 2 && (sum === 2 || sum === 3 || sum === 12)) {
        resultLabel = "Unlucky Sum!";
        sfx.lose();
      } else {
        resultLabel = "Rolled";
        sfx.lock();
      }

      setMessage(`${resultLabel} (${sum})`);
      setHistory((prev) =>
        [
          { id: Date.now(), diceValues: finalValues, sum, label: resultLabel },
          ...prev,
        ].slice(0, 5)
      );
    }, 1000);
  };

  const resetGame = () => {
    if (isRolling) return;
    setDiceValues(Array(numDice).fill(1) as DiceValue[]);
    setTotalScore(0);
    setRollCount(0);
    setHistory([]);
    setMessage("Roll the dice to start!");
  };

  const renderDice = (value: DiceValue, index: number) => {
    return (
      <div
        key={index}
        className={`relative bg-white dark:bg-gray-100 rounded-xl shadow-lg border-2 border-gray-200 dark:border-gray-300 p-1.5 grid grid-cols-3 grid-rows-3 gap-1 aspect-square w-14 h-14 sm:w-20 sm:h-20 ${
          isRolling ? "animate-bounce" : ""
        }`}
      >
        {[...Array(9)].map((_, i) => (
          <div key={i} className="flex items-center justify-center">
            {DICE_DOTS[value].includes(i) && (
              <div
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${
                  value === 1 || value === 4 ? "bg-red-500" : "bg-gray-800"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-start lg:justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-4 pt-8 transition-colors overflow-y-auto">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        {/* LEFT SIDE: DICE & CONTROLS */}
        <div className="flex flex-col items-center w-full gap-6">
          {/* Number of Dice */}
          <div className="flex items-center justify-center gap-3 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 w-max mx-auto">
            <label className="font-bold text-sm">Dice:</label>
            <select
              value={numDice}
              onChange={(e) => handleDiceCountChange(Number(e.target.value))}
              disabled={isRolling}
              className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg p-1.5 font-bold cursor-pointer disabled:opacity-50"
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>

          {/* Dice display */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 w-full">
            {displayValues.map((val, idx) => renderDice(val, idx))}
          </div>

          {/* Message */}
          <div className="h-8 flex items-center justify-center">
            <p
              className={`text-lg font-bold text-center transition-all ${
                isRolling
                  ? "text-cyan-500 animate-pulse"
                  : "text-gray-700 dark:text-gray-300"
              }`}
            >
              {message}
            </p>
          </div>

          {/* Roll Button */}
          <button
            onClick={rollDice}
            disabled={isRolling}
            className={`w-full max-w-[280px] py-4 rounded-xl font-bold text-lg text-white shadow-lg transition-all flex items-center justify-center gap-2
              ${
                isRolling
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-cyan-600 hover:bg-cyan-500 hover:scale-105 active:scale-95"
              }
            `}
          >
            <Dices className={`w-5 h-5 ${isRolling ? "animate-spin" : ""}`} />
            {isRolling ? "Rolling..." : "Roll Dice"}
          </button>
        </div>

        {/* RIGHT SIDE: SCORE & HISTORY */}
        <div className="w-full max-w-sm mx-auto flex flex-col gap-4 mt-6 lg:mt-0">
          <div className="text-center lg:text-left mb-2">
            <h2 className="text-3xl font-bold text-cyan-600 dark:text-cyan-400 flex items-center justify-center lg:justify-start gap-2">
              <Dices className="w-8 h-8" />
              Dice Roll
            </h2>
          </div>

          {/* Score board */}
          <div className="flex justify-between items-center bg-gray-100 dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="text-center w-1/2">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">
                Score
              </p>
              <p className="text-3xl font-bold text-yellow-500 flex items-center justify-center gap-2">
                <Trophy className="w-5 h-5" /> {totalScore}
              </p>
            </div>
            <div className="w-px h-10 bg-gray-300 dark:bg-gray-600"></div>
            <div className="text-center w-1/2">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">
                Rolls
              </p>
              <p className="text-3xl font-bold">{rollCount}</p>
            </div>
          </div>

          {/* History */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-3 border-b border-gray-200 dark:border-gray-800 pb-2">
              <History className="w-4 h-4 text-cyan-500" />
              Recent Rolls
            </h3>

            {history.length === 0 ? (
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center py-4">
                No rolls yet.
              </p>
            ) : (
              <ul className="space-y-2">
                {history.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between text-sm bg-gray-50 dark:bg-gray-800/50 p-2 rounded-lg"
                  >
                    <span className="flex items-center gap-2">
                      <span className="bg-white dark:bg-gray-700 px-2 py-0.5 rounded font-mono font-bold text-xs border border-gray-200 dark:border-gray-600">
                        {item.diceValues.join(" + ")}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400 text-xs">
                        {item.label}
                      </span>
                    </span>
                    <span className="font-bold text-cyan-600 dark:text-cyan-400">
                      {item.sum}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Reset */}
          <div className="flex justify-center lg:justify-start mt-2">
            <button
              onClick={resetGame}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 dark:hover:text-gray-300 transition"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Game
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}