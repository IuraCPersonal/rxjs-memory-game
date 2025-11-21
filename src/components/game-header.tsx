import { useObservableEagerState } from "observable-hooks";
import { gameInstance } from "../game/game";

export const GameHeader = () => {
  const score = useObservableEagerState(gameInstance.score$);
  const moves = useObservableEagerState(gameInstance.moves$);

  return (
    <div className="flex flex-col items-center gap-5 p-8 rounded-3xl shadow-sm shadow-white/10 w-full max-w-xl bg-amber-500 border-white/10">
      <h1 className="text-2xl font-mono text-center text-white">
        Memory Card Game
      </h1>
      <div className="flex gap-10 text-white font-mono">
        <div className="flex flex-col items-center">
          <span className="text-sm">Score</span>
          <span className="text-xl font-bold">{score}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-sm">Moves</span>
          <span className="text-xl font-bold">{moves}</span>
        </div>
      </div>
    </div>
  );
};
