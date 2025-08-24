import React from "react";
import { Pitch, PitchType } from "../../../types/baseball";
import { ZoneSelector } from "../ui/ZoneSelector";

interface PitcherPanelProps {
  isPlayerPitching: boolean;
  pitch: Pitch | null;
  onPitchChange: (pitch: Pitch) => void;
}

export const PitcherPanel: React.FC<PitcherPanelProps> = ({
  isPlayerPitching,
  pitch,
  onPitchChange,
}) => {
  const handleTypeChange = (type: PitchType) => {
    onPitchChange({ ...pitch, type } as Pitch);
  };

  const handleZoneChange = (zone: number) => {
    onPitchChange({ ...pitch, zone } as Pitch);
  };

  return (
    <div className="bg-blue-50 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">
        🥎 投手 {isPlayerPitching ? "(あなた)" : "(CPU)"}
      </h2>

      {isPlayerPitching ? (
        <div>
          <div className="mb-6">
            <h3 className="font-semibold mb-3 text-center">球種を選択:</h3>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => handleTypeChange("fastball")}
                className={`px-6 py-3 rounded-lg font-semibold text-lg ${
                  pitch?.type === "fastball"
                    ? "bg-red-500 text-white"
                    : "bg-white border-2 border-red-500 text-red-500 hover:bg-red-50"
                }`}
              >
                🔥 ストレート
              </button>
              <button
                onClick={() => handleTypeChange("changeup")}
                className={`px-6 py-3 rounded-lg font-semibold text-lg ${
                  pitch?.type === "changeup"
                    ? "bg-blue-500 text-white"
                    : "bg-white border-2 border-blue-500 text-blue-500 hover:bg-blue-50"
                }`}
              >
                🌀 チェンジアップ
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <ZoneSelector
              onZoneClick={handleZoneChange}
              selectedZone={pitch?.zone}
            />
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-600 py-8">
          <div className="text-4xl mb-2">🤖</div>
          <div className="text-lg">CPUが投球を準備中...</div>
        </div>
      )}
    </div>
  );
};
