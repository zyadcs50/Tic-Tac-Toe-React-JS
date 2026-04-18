import "./ScoreBoard.css";

export default function ScoreBoard({ score }) {
  return (
    <div className="scoreboard">
      <div className="score-card">
        <span className="score-label x">X</span>
        <span className="score-num">{score.X}</span>
      </div>
      <div className="score-card">
        <span className="score-label d">Draw</span>
        <span className="score-num">{score.D}</span>
      </div>
      <div className="score-card">
        <span className="score-label o">O</span>
        <span className="score-num">{score.O}</span>
      </div>
    </div>
  );
}
