export default function Card({ card, onClick }) {
  return (
    <button
      className="card"
      style={{
        '--hue': (card.id * 47) % 360,
        '--tilt': `${((card.id * 13) % 5) - 2}deg`,
      }}
      onClick={onClick}
    >
      <img src={card.image} alt={card.name} />
      <span>{card.name}</span>
    </button>
  );
}