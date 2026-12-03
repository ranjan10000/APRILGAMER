"use client";
import { sfx, unlockAudio } from "@/libs/audio";
import { useLocalStorage } from "@/components/useLocalStorage";

type Cell = "X" | "O" | null;

export default function TicTacToe() {
  // Persisted: board and whose turn it is survive a refresh
  const [board, setBoard] = useLocalStorage<Cell[]>("ttt-board", Array(9).fill(null));
  const [isXNext, setIsXNext] = useLocalStorage<boolean>("ttt-is-x-next", true);

  const calculateWinner = (squares: Cell[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);

  const handleClick = (i: number) => {
    if (winner || board[i]) return;

    unlockAudio();

    const newBoard = [...board];
    newBoard[i] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);

    sfx.lock();

    const newWinner = calculateWinner(newBoard);
    if (newWinner) {
      setTimeout(() => sfx.win(), 150);
    } else if (!newBoard.includes(null)) {
      // Draw
      setTimeout(() => sfx.move(), 150);
    }
  };

  const restart = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-4 transition-colors duration-300">
      <h2 className="text-3xl font-bold mb-4 text-cyan-600 dark:text-cyan-400 transition-colors">
        {winner ? `Winner: ${winner}` : `Next Player: ${isXNext ? "X" : "O"}`}
      </h2>

      <div className="grid grid-cols-3 gap-2 bg-gray-200 dark:bg-gray-800 p-2 rounded-xl transition-colors duration-300">
        {board.map((square, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className="w-20 h-20 text-4xl font-bold bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors flex items-center justify-center shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
          >
            {square}
          </button>
        ))}
      </div>

      <button
        onClick={restart}
        className="mt-6 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2 rounded-lg font-bold shadow-md transition"
      >
        Restart Game
      </button>
    </div>
  );
}