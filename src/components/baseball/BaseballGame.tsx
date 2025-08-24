import React from "react";
import { useBaseballGame } from "../../hooks/useBaseballGame";
import { ScoreBoard } from "./ui/ScoreBoard";
import { PitcherPanel } from "./game/PitcherPanel";
import { BatterPanel } from "./game/BatterPanel";
import { ResultDisplay } from "./game/ResultDisplay";

export const BaseballGame: React.FC = () => {
  const {
    gameState,
    pitch,
    guess,
    lastResult,
    setPitch,
    setGuess,
    togglePitching,
    nextPitch,
    executePitch,
    canExecutePitch,
  } = useBaseballGame();

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gradient-to-b from-green-100 to-blue-100 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-6 text-green-800">
        ⚾ 野球ゲーム ⚾
      </h1>

      <ScoreBoard gameState={gameState} onTogglePitching={togglePitching} />

      {gameState.gamePhase === "result" && lastResult && (
        <ResultDisplay result={lastResult} onNext={nextPitch} />
      )}

      {gameState.gamePhase === "selecting" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PitcherPanel
            isPlayerPitching={gameState.isPlayerPitching}
            pitch={pitch}
            onPitchChange={setPitch}
          />
          <BatterPanel
            isPlayerPitching={gameState.isPlayerPitching}
            guess={guess}
            onGuessChange={setGuess}
          />
        </div>
      )}

      {gameState.gamePhase === "selecting" && (
        <div className="text-center mt-8">
          <button
            onClick={executePitch}
            disabled={!canExecutePitch()}
            className={`text-2xl font-bold px-12 py-4 rounded-lg shadow-lg transition-all ${
              canExecutePitch()
                ? "bg-green-500 hover:bg-green-600 text-white hover:scale-105"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            ⚾ 投球！ ⚾
          </button>
        </div>
      )}
    </div>
  );
};
