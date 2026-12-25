import { useState, useCallback, useEffect } from 'react';

export function useScoreManager() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    // Load high score from localStorage
    const savedScore = localStorage.getItem('score');
    if (savedScore) {
      setHighScore(parseInt(savedScore));
    }
  }, []);

  const increment = useCallback((amount: number = 1) => {
    let newScore: number;
    setScore(prev => {
      newScore = prev + amount;
      return newScore;
    });
    return newScore!;
  }, []);

  const updateHighScore = useCallback(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('score', score.toString());
    }
  }, [score, highScore]);

  const reset = useCallback(() => {
    setScore(0);
  }, []);

  return {
    score,
    highScore,
    increment,
    updateHighScore,
    reset,
    getScore: () => score,
    getHighScore: () => highScore
  };
}