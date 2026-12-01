import "./Card.css";

export default function Card({ card, handleChoice, flipped }) {
  return (
    <button
      type="button"
      className={`card ${flipped ? "is-flipped" : ""}`}
      onClick={() => handleChoice(card)}
      aria-label={flipped ? `Card ${card.src}` : "Face-down card"}
      aria-pressed={flipped}
    >
      <span className="card-inner">
        <span className="card-face card-back" aria-hidden="true">
          <span className="card-back-pattern" />
        </span>
        <span
          className={`card-face card-front card-${card.color}`}
          aria-hidden="true"
        >
          <span className="card-corner">
            <span>{card.src}</span>
            <span>{card.suit}</span>
          </span>
          <span className="card-center">
            <span className="card-center-suit">{card.suit}</span>
            <span className="card-center-rank">{card.src}</span>
          </span>
          <span className="card-corner card-corner-bottom">
            <span>{card.src}</span>
            <span>{card.suit}</span>
          </span>
        </span>
      </span>
    </button>
  );
}
