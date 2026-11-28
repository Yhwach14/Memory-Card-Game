import { useState } from 'react';
import { shuffle } from '../utils/shuffle';

export default function useGame(cards) {
  const [clickedIds, setClickedIds] = useState([]);
  const [bestScore, setBestScore] = useState(0);
  const [order, setOrder] = useState(null); // null = use fetched order
  const [status, setStatus] = useState('playing'); // 'playing' | 'won' | 'lost'

  const score = clickedIds.length;
  const displayedCards = order ?? cards;

  function handleCardClick(id) {
    if (status !== 'playing') return;

    setOrder(shuffle(displayedCards));

    if (clickedIds.includes(id)) {
      setBestScore((best) => Math.max(best, score));
      setStatus('lost');
      return;
    }

    const next = [...clickedIds, id];
    setClickedIds(next);

    if (next.length === cards.length) {
      setBestScore((best) => Math.max(best, next.length));
      setStatus('won');
    }
  }

  function reset() {
    setClickedIds([]);
    setOrder(shuffle(cards));
    setStatus('playing');
  }

  return { displayedCards, score, bestScore, status, handleCardClick, reset };
}
