export interface GameState {
  balls: number;
  strikes: number;
  inning: number;
  outs: number;
  score: { player: number; cpu: number };
  isPlayerPitching: boolean;
  gamePhase: "selecting" | "revealing" | "result";
}

export interface Pitch {
  type: "fastball" | "changeup";
  zone: number; // 1-9 (ストライクゾーン), 10-17 (ボールゾーン)
}

export interface Guess {
  type: "fastball" | "changeup" | "any";
  zone: number; // 1-9
}

export interface GameResult {
  type: string;
  description: string;
  icon: string;
  color: string;
}

export type PitchType = "fastball" | "changeup";
export type GuessType = "fastball" | "changeup" | "any";
export type GamePhase = "selecting" | "revealing" | "result";
