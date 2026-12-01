import "./App.css";
import Card from "./components/Card";
import { useEffect, useRef, useState } from "react";

const cardImages = [
  { src: "A", suit: "♠", color: "black", matched: false },
  { src: "B", suit: "♥", color: "red", matched: false },
  { src: "C", suit: "♦", color: "red", matched: false },
  { src: "D", suit: "♣", color: "black", matched: false },
  { src: "E", suit: "♠", color: "black", matched: false },
];

const formatTime = (seconds) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(
    seconds % 60
  ).padStart(2, "0")}`;

function App() {
  const [cards, setCards] = useState([]);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [turnCount, setTurnCount] = useState(0);

  // Store the timeout so a new game can cancel it.
  const mismatchTimeout = useRef(null);
  const gameStartedAt = useRef(null);
  const gameComplete =
    cards.length > 0 && cards.every((card) => card.matched);

  // Start the timer when the game starts.
  useEffect(() => {
    if (!timerRunning) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setElapsedSeconds(
        Math.floor((Date.now() - gameStartedAt.current) / 1000)
      );
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timerRunning]);

  // Stop the timer when the game is complete.
  useEffect(() => {
    if (gameComplete) {
      setElapsedSeconds(
        Math.floor((Date.now() - gameStartedAt.current) / 1000)
      );
      setTimerRunning(false);
    }
  }, [gameComplete]);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setDisabled(false);
  };

  const shuffleCards = () => {
    // Cancel any pending mismatch timeout.
    if (mismatchTimeout.current) {
      clearTimeout(mismatchTimeout.current);
      mismatchTimeout.current = null;
    }

    const shuffledCards = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map((card, index) => ({
        ...card,
        id: index,
      }));

    setCards(shuffledCards);
    gameStartedAt.current = Date.now();
    setElapsedSeconds(0);
    setTimerRunning(true);
    setTurnCount(0);
    resetTurn();
  };

  const handleChoice = (card) => {
    // Ignore clicks while resolving a pair.
    if (disabled || card.matched) {
      return;
    }

    // First card selected.
    if (!choiceOne) {
      setChoiceOne(card);
      return;
    }

    // Don't allow the same card to be selected twice.
    if (choiceOne.id === card.id) {
      return;
    }

    // Second card selected.
    setTurnCount((count) => count + 1);
    setChoiceTwo(card); //only informs UI
    setDisabled(true);

    if (choiceOne.src === card.src) {
      // The cards match.
      setCards((prevCards) =>
        prevCards.map((currentCard) => {
          if (currentCard.src === card.src) {
            return { ...currentCard, matched: true };
          }

          return currentCard;
        })
      );
      // Matched cards stay visible because they are marked matched.

      resetTurn();
    } else {
      // The cards don't match. Give the player time to see them.
      mismatchTimeout.current = setTimeout(() => {
        resetTurn();
        mismatchTimeout.current = null;
      }, 1000);
    }
  };

  return (
    <div className="App">
      <main className="game-shell">
        <div className="game-toolbar">
          <div className="game-counter" aria-live="polite">
            <span className="game-stat-label">Attempts</span>
            <span className="game-stat-value">{turnCount}</span>
          </div>
          <div className="game-timer" role="timer" aria-label="Time elapsed">
            <span className="game-stat-label">Time</span>
            <span className="game-stat-value">{formatTime(elapsedSeconds)}</span>
          </div>
        </div>

        <header className="game-header">
          <p className="game-kicker">The Card Table</p>
          <h1>Memory Game</h1>
          <p className="game-description">
            Find all five matching pairs.
          </p>
        </header>

        <button className="new-game" onClick={shuffleCards}>
          New Game
        </button>

        <div className="card-grid" aria-label="Memory cards">
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              handleChoice={handleChoice}
              flipped={card === choiceOne || card === choiceTwo || card.matched}
            />
          ))}
        </div>

        {gameComplete && (
          <div className="win-overlay">
            <section
              className="win-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="win-title"
            >
              <p className="game-kicker">The Card Table</p>
              <h2 className="win-title" id="win-title">
                You Win
              </h2>
              <div className="win-results">
                <div className="win-result">
                  <span className="win-result-label">Attempts</span>
                  <span className="win-result-value">{turnCount}</span>
                </div>
                <div className="win-result">
                  <span className="win-result-label">Time</span>
                  <span className="win-result-value">
                    {formatTime(elapsedSeconds)}
                  </span>
                </div>
              </div>
              <button
                className="new-game"
                onClick={shuffleCards}
                autoFocus
              >
                New Game
              </button>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
