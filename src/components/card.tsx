import { gameInstance, type Card as CardType } from "../game/game";

export const Card = ({ card }: { card: CardType }) => {
  return (
    <div
      className={`card ${card.isFlipped ? "flipped" : ""}`}
      onClick={() => gameInstance.flipCard(card)}
    >
      <div className="card-front">?</div>
      <div className="card-back">{card.value}</div>
    </div>
  );
};
