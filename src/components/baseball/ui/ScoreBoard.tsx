import React from "react";
import { GameState } from "../../../types/baseball";

interface ScoreBoardProps {
  gameState: GameState;
  onTogglePitching: () => void;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  gameState,
  onTogglePitching,
}) => {
  return (
    <div className="bg-gray-900 text-white p-6 rounded-lg mb-6 shadow-lg">
      <div className="grid grid-cols-5 gap-4 text-center">
        <div>
          <div className="text-sm text-gray-300">プレイヤー</div>
          <div className="text-3xl font-bold text-blue-400">
            {gameState.score.player}
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-300">{gameState.inning}回</div>
          <div className="text-lg text-green-400">
            {gameState.isPlayerPitching ? "⬇️攻撃" : "⬆️守備"}
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-300">カウント</div>
          <div className="text-2xl">
            <span className="text-green-400">{gameState.balls}B</span>{" "}
            <span className="text-red-400">{gameState.strikes}S</span>{" "}
            <span className="text-yellow-400">{gameState.outs}O</span>
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-300">CPU</div>
          <div className="text-3xl font-bold text-red-400">
            {gameState.score.cpu}
          </div>
        </div>
        <div>
          <button
            onClick={onTogglePitching}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-2 rounded text-sm"
          >
            攻守交代
          </button>
        </div>
      </div>
    </div>
  );
};
