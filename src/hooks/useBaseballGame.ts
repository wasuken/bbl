import { useState } from "react";
import { GameState, Pitch, Guess, GameResult } from "../types/baseball";
import {
  generateCPUPitch,
  generateCPUGuess,
  calculateResult,
  getResultDisplay,
} from "../utils/gameLogic";

export const useBaseballGame = () => {
  const [gameState, setGameState] = useState<GameState>({
    balls: 0,
    strikes: 0,
    inning: 1,
    outs: 0,
    score: { player: 0, cpu: 0 },
    isPlayerPitching: true,
    gamePhase: "selecting",
  });

  const [pitch, setPitch] = useState<Pitch | null>(null);
  const [guess, setGuess] = useState<Guess | null>(null);
  const [lastResult, setLastResult] = useState<GameResult | null>(null);

  const togglePitching = () => {
    setGameState((prev) => ({
      ...prev,
      isPlayerPitching: !prev.isPlayerPitching,
      balls: 0,
      strikes: 0,
      gamePhase: "selecting",
    }));
    setPitch(null);
    setGuess(null);
    setLastResult(null);
  };

  const nextPitch = () => {
    setGameState((prev) => ({
      ...prev,
      gamePhase: "selecting",
    }));
    setPitch(null);
    setGuess(null);
    setLastResult(null);
  };

  const executePitch = () => {
    let actualPitch: Pitch;
    let batterGuess: Guess;

    if (gameState.isPlayerPitching) {
      actualPitch = pitch!;
      batterGuess = generateCPUGuess();
    } else {
      actualPitch = generateCPUPitch();
      batterGuess = guess!;
    }

    const { result, isBall } = calculateResult(actualPitch, batterGuess);
    const resultDisplay = getResultDisplay(result, isBall);

    setGameState((prev) => {
      let newBalls = prev.balls;
      let newStrikes = prev.strikes;
      let newOuts = prev.outs;
      let newScore = { ...prev.score };
      let isAtBatOver = false;

      if (isBall) {
        newBalls++;
        if (newBalls >= 4) {
          if (prev.isPlayerPitching) {
            newScore.cpu += 1;
          } else {
            newScore.player += 1;
          }
          isAtBatOver = true;
        }
      } else {
        switch (result) {
          case "hit":
            if (prev.isPlayerPitching) {
              newScore.cpu += 1;
            } else {
              newScore.player += 1;
            }
            isAtBatOver = true;
            break;
          case "foul":
            if (newStrikes < 2) newStrikes++;
            break;
          case "strike":
          case "swing_miss":
            newStrikes++;
            if (newStrikes >= 3) {
              newOuts++;
              isAtBatOver = true;
            }
            break;
        }
      }

      if (isAtBatOver) {
        newBalls = 0;
        newStrikes = 0;
      }

      return {
        ...prev,
        balls: newBalls,
        strikes: newStrikes,
        outs: newOuts,
        score: newScore,
        gamePhase: "result",
      };
    });

    setLastResult({
      ...resultDisplay,
      description: `${resultDisplay.description}
投球: ${actualPitch.type === "fastball" ? "ストレート" : "チェンジアップ"} ${actualPitch.zone <= 9 ? `(ストライクゾーン${actualPitch.zone})` : "(ボール球)"}
予想: ${batterGuess.type === "any" ? "任意" : batterGuess.type === "fastball" ? "ストレート" : "チェンジアップ"} (ゾーン${batterGuess.zone})`,
    });
  };

  const canExecutePitch = () => {
    if (gameState.isPlayerPitching) {
      return pitch !== null;
    } else {
      return guess !== null;
    }
  };

  return {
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
  };
};
