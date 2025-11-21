import { BehaviorSubject, map, Subject, take } from "rxjs";
import { cardValues } from "../lib/config";

export interface Card {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export class Game {
  private static instance: Game;

  static FLIP_TIMEOUT = 1000;

  #flippedCardIds: number[] = [];
  #locked: boolean = false;

  #startGameNotifier$ = new Subject<void>();
  #cards$ = new BehaviorSubject<Array<Card>>([]);
  #moves = new BehaviorSubject<number>(0);
  #score = new BehaviorSubject<number>(0);

  // public state
  cards$ = this.#cards$.asObservable();
  score$ = this.#score.asObservable();
  moves$ = this.#moves.asObservable();

  #gameSubscription = this.#startGameNotifier$
    .pipe(
      map(() => {
        const cards: Array<Card> = cardValues.map((value, index) => ({
          id: index,
          value,
          isFlipped: false,
          isMatched: false,
        }));

        return cards;
      }),
      take(1)
    )
    .subscribe((cards) => {
      this.#cards$.next(cards);
    });

  start = (): void => {
    this.#startGameNotifier$.next();
  };

  flipCard = (card: Card): void => {
    const cards = this.#cards$.value;
    const flippedCards = [...this.#flippedCardIds];

    if (
      card.isFlipped ||
      card.isMatched ||
      this.#flippedCardIds.length === 2 ||
      this.#locked
    )
      return;

    const updatedCards = cards.map((c) =>
      c.id === card.id ? { ...c, isFlipped: true } : c
    );

    this.#cards$.next(updatedCards);
    this.#flippedCardIds.push(card.id);

    if (flippedCards.length === 1) {
      this.#locked = true;
      const firstCard = cards[flippedCards[0]];

      if (firstCard.value === card.value) {
        this.#score.next(this.#score.value + 1);
        this.#cards$.next(
          this.#cards$.value.map((c) => {
            if (c.id === card.id || c.id === firstCard.id) {
              return { ...c, isMatched: true };
            } else {
              return c;
            }
          })
        );

        this.#locked = false;
        this.#flippedCardIds = [];
      } else {
        // flip back card 1, card 2
        setTimeout(() => {
          this.#locked = false;
          this.#restFlippedCards();
        }, Game.FLIP_TIMEOUT);
      }

      this.#moves.next(this.#moves.value + 1);
    }
  };

  /** privates */

  #restFlippedCards = (): void => {
    this.#cards$.next(
      this.#cards$.value.map((card) => {
        if (this.#flippedCardIds.includes(card.id)) card.isFlipped = false;
        return card;
      })
    );
    this.#flippedCardIds = [];
  };

  private constructor() {}

  /** static utilities */
  static getInstance(): Game {
    if (!Game.instance) Game.instance = new Game();
    return Game.instance;
  }
}

export const gameInstance = Game.getInstance();
