import "./Cell.css";

export default function Cell({ sym, isWinning, gameOver, onClick }) {
  const classes = [
    "cell",
    sym ? "filled" : "",
    isWinning ? "winning" : "",
    gameOver && !sym ? "gameover" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      data-sym={sym || undefined}
      onClick={onClick}
      role="button"
      aria-label={sym ? `Cell filled with ${sym}` : "Empty cell"}
    >
      {sym && <span className="sym">{sym}</span>}
    </div>
  );
}
