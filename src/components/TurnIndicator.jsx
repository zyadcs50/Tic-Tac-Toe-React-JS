import "./TurnIndicator.css";

export default function TurnIndicator({ turn, gameOver }) {
  if (gameOver) return null;

  return (
    <div className="turn-indicator">
      <div className={`turn-dot ${turn === "O" ? "o" : "x"}`} />
      <span className="turn-label">Turn</span>
      <span className={`turn-sym ${turn === "O" ? "o" : "x"}`}>{turn}</span>
    </div>
  );
}
