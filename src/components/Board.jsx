import Cell from "./Cell";
import "./Board.css";

export default function Board({ board, winningLine, gameOver, onCellClick }) {
  return (
    <div className="board">
      {board.map((sym, i) => (
        <Cell
          key={i}
          sym={sym}
          isWinning={winningLine.includes(i)}
          gameOver={gameOver}
          onClick={() => onCellClick(i)}
        />
      ))}
    </div>
  );
}
