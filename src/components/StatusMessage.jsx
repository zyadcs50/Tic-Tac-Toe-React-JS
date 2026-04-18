import "./StatusMessage.css";

export default function StatusMessage({ result }) {
  if (!result) return <p className="status" />;

  const isWin = result.sym !== null;
  const text = isWin ? `Player ${result.sym} wins!` : "It's a draw!";

  return <p className={`status ${isWin ? "win" : "draw"}`}>{text}</p>;
}
