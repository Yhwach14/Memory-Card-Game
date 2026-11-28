import { useCallback, useEffect, useState } from 'react';

export default function useCards(limit = 20, offset = 0) {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCards() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `https://pokeapi.co/api/v2/pokemon/?limit=${limit}&offset=${offset}`,
          { signal: controller.signal },
        );
        if (!res.ok) {
          throw new Error(`HTTP error ${res.status}`);
        }

        const json = await res.json();
        const mappedCards = json.results.map((card) => {
          const id = Number(card.url.split('/').filter(Boolean).pop());
          return {
            id,
            name: card.name,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
          };
        });

        setCards(mappedCards);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchCards();

    return () => controller.abort();
  }, [limit, offset, attempt]);

  return { cards, loading, error, retry };
}
