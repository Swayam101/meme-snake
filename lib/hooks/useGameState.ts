import { useState, useCallback } from 'react';
import { GameMode } from '../config/gameModes';
import { normalMode } from '../config/gameModes';

export function useGameState() {
  const [currentGameMode, setCurrentGameMode] = useState<GameMode>({ ...normalMode });
  const [gameOver, setGameOver] = useState(false);
  const [lastRenderTime, setLastRenderTime] = useState(0);

  const setGameMode = useCallback((mode: GameMode) => {
    // Pause current audio if exists
    if (currentGameMode.bgMusic) {
      try {
        currentGameMode.bgMusic.pause();
        currentGameMode.bgMusic.currentTime = 0;
      } catch (e) {
        // Ignore audio errors
      }
    }
    
    setCurrentGameMode({ ...mode });
    
    // Play new audio if exists
    if (mode.bgMusic) {
      try {
        mode.bgMusic.play();
      } catch (e) {
        // Ignore audio errors
      }
    }
  }, [currentGameMode]);

  return {
    currentGameMode,
    gameOver,
    setGameOver,
    lastRenderTime,
    setLastRenderTime,
    setGameMode,
    isGameOver: () => gameOver
  };
}