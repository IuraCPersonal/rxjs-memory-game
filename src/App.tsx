import { useEffect } from "react";
import { Card } from "./components/card";
import { GameHeader } from "./components/game-header";
import { gameInstance } from "./game/game";
import { useObservableEagerState } from "observable-hooks";

export const App = () => {
  useEffect(() => {
    gameInstance.start();
  }, []);

  const cards = useObservableEagerState(gameInstance.cards$);

  return (
    <main className="flex flex-col items-center justify-center gap-8">
      <GameHeader />

      <div className="grid grid-cols-4 max-w-xl gap-4 w-full">
        {cards.map((value) => (
          <Card key={value.id} card={value} />
        ))}
      </div>
    </main>
  );
};
