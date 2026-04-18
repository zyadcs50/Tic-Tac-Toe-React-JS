import { useState, useCallback } from "react";
import Board from "./components/Board";
import ScoreBoard from "./components/ScoreBoard";
import TurnIndicator from "./components/TurnIndicator";
import StatusMessage from "./components/StatusMessage";
import "./App.css";

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function checkWinner(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { sym: board[a], line: [a, b, c] };
    }
  }
  if (board.every((cell) => cell !== "")) {
    return { sym: null, line: [] };
  }
  return null;
}

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [turn, setTurn] = useState("X");
  const [result, setResult] = useState(null); // null | { sym, line }
  const [score, setScore] = useState({ X: 0, O: 0, D: 0 });

  const handleCellClick = useCallback(
    (index) => {
      if (result || board[index]) return;

      const newBoard = [...board];
      newBoard[index] = turn;
      setBoard(newBoard);

      const gameResult = checkWinner(newBoard);
      if (gameResult) {
        setResult(gameResult);
        setScore((prev) => {
          const key = gameResult.sym ?? "D";
          return { ...prev, [key]: prev[key] + 1 };
        });
      } else {
        setTurn((prev) => (prev === "X" ? "O" : "X"));
      }
    },
    [board, turn, result]
  );

  const handleRestart = useCallback(() => {
    setBoard(Array(9).fill(""));
    setTurn("X");
    setResult(null);
  }, []);

  return (
    <div className="app">
      <div className="glow" />
      <p className="app-title">Tic Tac Toe</p>

      <ScoreBoard score={score} />
      <TurnIndicator turn={turn} gameOver={!!result} />
      <StatusMessage result={result} />

      <Board
        board={board}
        winningLine={result?.line ?? []}
        gameOver={!!result}
        onCellClick={handleCellClick}
      />

      <button className="restart-btn" onClick={handleRestart}>
        Restart
      </button>
    </div>
  );
}
