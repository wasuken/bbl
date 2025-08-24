import React from "react";
import { GameResult } from "../../../types/baseball";

interface ResultDisplayProps {
  result: GameResult;
  onNext: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({
  result,
  onNext,
}) => {
  return (
    <div className="bg-white p-8 rounded-lg mb-6 shadow-lg text-center">
      <div className={`text-8xl mb-4 ${result.color}`}>{result.icon}</div>
      <div className={`text-3xl font-bold mb-2 ${result.color}`}>
        {result.type}
      </div>
      <div className="text-gray-600 whitespace-pre-line text-sm">
        {result.description}
      </div>
      <button
        onClick={onNext}
        className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg text-xl font-semibold mt-4"
      >
        次の投球 →
      </button>
    </div>
  );
};
