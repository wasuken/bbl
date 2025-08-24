import { Pitch, Guess } from "../types/baseball";

// CPU の投球生成
export const generateCPUPitch = (): Pitch => {
  const shouldThrowBall = Math.random() < 0.3; // 30%でボール球
  return {
    type: Math.random() > 0.6 ? "changeup" : "fastball",
    zone: shouldThrowBall
      ? Math.floor(Math.random() * 8) + 10 // ボールゾーン (10-17)
      : Math.floor(Math.random() * 9) + 1, // ストライクゾーン (1-9)
  };
};

// CPU の予想生成
export const generateCPUGuess = (): Guess => {
  return {
    type:
      Math.random() > 0.7
        ? "any"
        : Math.random() > 0.5
          ? "fastball"
          : "changeup",
    zone: Math.floor(Math.random() * 9) + 1,
  };
};

// 結果判定
export const calculateResult = (actualPitch: Pitch, batterGuess: Guess) => {
  const isStrike = actualPitch.zone <= 9;

  if (!isStrike) {
    // ボール球の場合
    const swingChance = 0.2; // 20%でボール球を振る
    if (Math.random() < swingChance) {
      return { result: "swing_miss", isBall: false }; // ボール球を振って空振り
    } else {
      return { result: "ball", isBall: true };
    }
  }

  // ストライク球の場合
  const zoneMatch = actualPitch.zone === batterGuess.zone;
  const typeMatch =
    batterGuess.type === "any" || actualPitch.type === batterGuess.type;

  let hitChance = 0.1; // ベース確率

  if (zoneMatch) hitChance += 0.4;
  if (typeMatch) hitChance += 0.3;
  if (zoneMatch && typeMatch) hitChance += 0.2; // ボーナス

  const random = Math.random();

  if (random < hitChance) {
    return { result: "hit", isBall: false };
  } else if (random < hitChance + 0.2) {
    return { result: "foul", isBall: false };
  } else {
    return { result: "strike", isBall: false };
  }
};

// 結果アイコンとメッセージ
export const getResultDisplay = (result: string, isBall: boolean) => {
  switch (result) {
    case "hit":
      return {
        icon: "⚾",
        color: "text-blue-600",
        type: "ヒット！",
        description: "バッターの勝利！",
      };
    case "strike":
      return {
        icon: "👊",
        color: "text-red-600",
        type: "ストライク！",
        description: "ピッチャーの勝利！",
      };
    case "swing_miss":
      return {
        icon: "💨",
        color: "text-red-600",
        type: "空振り！",
        description: "ボール球を振ってしまった！",
      };
    case "foul":
      return {
        icon: "⚽",
        color: "text-yellow-600",
        type: "ファウル",
        description: "惜しい！",
      };
    case "ball":
      return {
        icon: "🟢",
        color: "text-green-600",
        type: "ボール",
        description: "よく見送った！",
      };
    default:
      return {
        icon: "❓",
        color: "text-gray-600",
        type: "結果",
        description: "",
      };
  }
};
