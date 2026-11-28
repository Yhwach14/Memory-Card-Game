import useCards from './hooks/useCards';
import useGame from './hooks/useGame';
import CardGrid from './components/CardGrid';

export default function App() {
  const { cards, loading, error, retry } = useCards(12);
  const { displayedCards, score, bestScore, status, handleCardClick, reset } =
    useGame(cards);

  if (loading) return <p className="status-message">Loading cards...</p>;

  if (error) {
    return (
      <div className="status-message">
        <p>Couldn't load the cards: {error}</p>
        <button className="btn" onClick={retry}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <main>
      <header className="app-header">
        <div>
          <h1>Memory cards</h1>
          <p className="hint">
            Click every card once. Click one twice and the round ends.
          </p>
        </div>

        <dl className="scoreboard">
          <div className="stat stat-score">
            <dt>Score</dt>
            <dd key={score} className="bump">
              {score}
            </dd>
            <dt>Best</dt>
            <dd key={bestScore} className="bump">
              {bestScore}
            </dd>
          </div>
        </dl>
      </header>

      <div
        className="progress"
        role="progressbar"
        aria-label="Cards found"
        aria-valuemin={0}
        aria-valuemax={cards.length}
        aria-valuenow={score}
      >
        <div
          className="progress-fill"
          style={{ width: `${(score / cards.length) * 100}%` }}
        />
      </div>

      <CardGrid cards={displayedCards} onCardClick={handleCardClick} />

      {status !== 'playing' && (
        <div className="game-over">
          <div
            className="game-over-panel"
            data-status={status}
            role="dialog"
            aria-modal="true"
            aria-labelledby="game-over-title"
          >
            <h2 id="game-over-title">
              {status === 'won' ? 'You found them all' : "That's a repeat"}
            </h2>
            <p>
              {status === 'won'
                ? `All ${cards.length} cards, no repeats.`
                : `You got ${score} in a row.`}
            </p>
            <button className="btn" onClick={reset}>
              Play again
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
