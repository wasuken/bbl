import React from "react";
import { Guess, GuessType } from "../../../types/baseball";
import { ZoneSelector } from "../ui/ZoneSelector";

interface BatterPanelProps {
  isPlayerPitching: boolean;
  guess: Guess | null;
  onGuessChange: (guess: Guess) => void;
}

export const BatterPanel: React.FC<BatterPanelProps> = ({
  isPlayerPitching,
  guess,
  onGuessChange,
}) => {
  const handleTypeChange = (type: GuessType) => {
    onGuessChange({ ...guess, type } as Guess);
  };

  const handleZoneChange = (zone: number) => {
    onGuessChange({ ...guess, zone } as Guess);
  };

  return (
    <div className="bg-red-50 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">
        🏏 打者 {isPlayerPitching ? "(CPU)" : "(あなた)"}
      </h2>

      {!isPlayerPitching ? (
        <div>
          <div className="mb-6">
            <h3 className="font-semibold mb-3 text-center">球種予想:</h3>
            <div className="flex gap-2 justify-center">
              <button
                onClick={() => handleTypeChange("fastball")}
                className={`px-4 py-2 text-sm rounded-lg font-semibold ${
                  guess?.type === "fastball"
                    ? "bg-red-500 text-white"
                    : "bg-white border border-red-500 text-red-500"
                }`}
              >
                ストレート
              </button>
              <button
                onClick={() => handleTypeChange("changeup")}
                className={`px-4 py-2 text-sm rounded-lg font-semibold ${
                  guess?.type === "changeup"
                    ? "bg-blue-500 text-white"
                    : "bg-white border border-blue-500 text-blue-500"
                }`}
              >
                チェンジアップ
              </button>
              <button
                onClick={() => handleTypeChange("any")}
                className={`px-4 py-2 text-sm rounded-lg font-semibold ${
                  guess?.type === "any"
                    ? "bg-green-500 text-white"
                    : "bg-white border border-green-500 text-green-500"
                }`}
              >
                任意
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <ZoneSelector
              onZoneClick={handleZoneChange}
              selectedZone={guess?.zone}
              isStrikeZoneOnly={true}
            />
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-600 py-8">
          <div className="text-4xl mb-2">🤖</div>
          <div className="text-lg">CPUが打席準備中...</div>
        </div>
      )}
    </div>
  );
};
