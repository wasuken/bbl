import React from "react";

interface ZoneSelectorProps {
  onZoneClick?: (zone: number) => void;
  selectedZone?: number;
  isStrikeZoneOnly?: boolean;
}

export const ZoneSelector: React.FC<ZoneSelectorProps> = ({
  onZoneClick,
  selectedZone,
  isStrikeZoneOnly = false,
}) => {
  const strikeZones = [];
  const ballZones = [];

  // ストライクゾーン (1-9)
  for (let i = 1; i <= 9; i++) {
    strikeZones.push(
      <button
        key={i}
        onClick={() => onZoneClick && onZoneClick(i)}
        disabled={!onZoneClick}
        className={`
          w-12 h-12 border-2 border-gray-600 flex items-center justify-center text-sm font-bold
          ${selectedZone === i ? "bg-blue-500 text-white" : "bg-green-100 hover:bg-green-200"}
          ${!onZoneClick ? "cursor-default" : "cursor-pointer"}
        `}
      >
        {i}
      </button>,
    );
  }

  if (!isStrikeZoneOnly) {
    // ボールゾーン (10-17)
    const ballZonePositions = [
      { zone: 10, label: "L", position: "left" },
      { zone: 11, label: "R", position: "right" },
      { zone: 12, label: "H", position: "top" },
      { zone: 13, label: "B", position: "bottom" },
      { zone: 14, label: "HL", position: "top-left" },
      { zone: 15, label: "HR", position: "top-right" },
      { zone: 16, label: "BL", position: "bottom-left" },
      { zone: 17, label: "BR", position: "bottom-right" },
    ];

    ballZonePositions.forEach(({ zone, label }) => {
      ballZones.push(
        <button
          key={zone}
          onClick={() => onZoneClick && onZoneClick(zone)}
          disabled={!onZoneClick}
          className={`
            w-8 h-8 border border-red-400 flex items-center justify-center text-xs font-bold
            ${selectedZone === zone ? "bg-red-500 text-white" : "bg-red-100 hover:bg-red-200"}
            ${!onZoneClick ? "cursor-default" : "cursor-pointer"}
          `}
        >
          {label}
        </button>,
      );
    });
  }

  return (
    <div className="flex flex-col items-center">
      <div className="text-sm font-semibold mb-2">コース選択</div>
      <div className="relative">
        {/* ボールゾーン配置 */}
        {!isStrikeZoneOnly && (
          <>
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
              {ballZones[2]}
            </div>
            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
              {ballZones[3]}
            </div>
            <div className="absolute top-1/2 -left-10 transform -translate-y-1/2">
              {ballZones[0]}
            </div>
            <div className="absolute top-1/2 -right-10 transform -translate-y-1/2">
              {ballZones[1]}
            </div>
            <div className="absolute -top-10 -left-10">{ballZones[4]}</div>
            <div className="absolute -top-10 -right-10">{ballZones[5]}</div>
            <div className="absolute -bottom-10 -left-10">{ballZones[6]}</div>
            <div className="absolute -bottom-10 -right-10">{ballZones[7]}</div>
          </>
        )}

        {/* ストライクゾーン */}
        <div className="grid grid-cols-3 gap-1 w-fit p-4">{strikeZones}</div>
      </div>

      {!isStrikeZoneOnly && (
        <div className="text-xs text-gray-600 mt-2">
          緑: ストライクゾーン / 赤: ボールゾーン
        </div>
      )}
    </div>
  );
};
