'use client';

import { useEffect, useCallback, useState } from 'react';
import { useGameState } from '../lib/hooks/useGameState';
import { useScoreManager } from '../lib/hooks/useScoreManager';
import { useKeyboardInput } from '../lib/hooks/useKeyboardInput';
import { useSnake } from '../lib/game/snake';
import { useFood } from '../lib/game/food';
import { useGameLoop } from '../lib/game/gameLoop';
import { outsideGrid } from '../lib/utils/grid';
import { audioManager } from '../lib/utils/audioManager';
import { normalMode } from '../lib/config/gameModes';
import Menu from './Menu';
import PlayerCard from './PlayerCard';
import GameBoard from './GameBoard';

export default function SnakeGame() {
  const { 
    currentGameMode, 
    gameOver, 
    setGameOver, 
    lastRenderTime, 
    setLastRenderTime,
    setGameMode 
  } = useGameState();
  
  const { 
    score, 
    highScore, 
    increment, 
    updateHighScore, 
    reset: resetScore 
  } = useScoreManager();
  
  const { getInputDirection } = useKeyboardInput();
  
  const {
    update: updateSnake,
    expand,
    onSnake,
    getHead,
    hasSelfCollision,
    getBody,
    reset: resetSnake
  } = useSnake();
  
  const {
    update: updateFood,
    getPosition: getFoodPosition,
    reset: resetFood
  } = useFood(onSnake);

  const [isGameStarted, setIsGameStarted] = useState(false);

  // Update body background when game mode changes
  useEffect(() => {
    document.body.style.backgroundImage = currentGameMode.back;
    document.body.style.backgroundPosition = 'center';
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundSize = 'cover';
  }, [currentGameMode]);

  const update = useCallback(() => {
    const inputDirection = getInputDirection();
    updateSnake(inputDirection);
    
    const foodEaten = updateFood(expand);
    if (foodEaten) {
      increment();
    }
  }, [getInputDirection, updateSnake, updateFood, expand, increment]);

  const draw = useCallback(() => {
    // This is handled by React's rendering, so we don't need to do anything here
  }, []);

  const checkDeath = useCallback(() => {
    const headPosition = getHead();
    const isDead = outsideGrid(headPosition) || hasSelfCollision();
    
    if (isDead) {
      setGameOver(true);
    }
  }, [getHead, hasSelfCollision, setGameOver]);

  const handleGameOver = useCallback(() => {
    const alertMessage = currentGameMode.gameOver;
    
    if (confirm(alertMessage)) {
      updateHighScore();
      resetSnake();
      resetFood();
      resetScore();
      setGameOver(false);
      setLastRenderTime(0);
      setIsGameStarted(false);
    }
  }, [currentGameMode.gameOver, updateHighScore, resetSnake, resetFood, resetScore, setGameOver, setLastRenderTime]);

  const { start, stop } = useGameLoop({
    gameOver,
    setGameOver,
    lastRenderTime,
    setLastRenderTime,
    update,
    draw,
    checkDeath,
    onGameOver: handleGameOver
  });

  const startGame = useCallback(() => {
    // Initialize audio with default mode
    let normalAudio = null;
    if (audioManager) {
      normalAudio = audioManager.getAudio('normal');
    }
    const modeWithAudio = { ...normalMode, bgMusic: normalAudio };
    setGameMode(modeWithAudio);
    
    setIsGameStarted(true);
    start();
  }, [start, setGameMode]);

  return (
    <div className="min-h-screen flex justify-center items-center font-['Proza_Libre']">
      <Menu onModeChange={setGameMode} />
      <PlayerCard highScore={highScore} currentScore={score} onUpdateScore={() => {}} />
      
      {!isGameStarted ? (
        <button 
          onClick={startGame}
          className="px-8 py-4 bg-white/20 backdrop-blur-md rounded-lg text-white text-xl font-bold hover:bg-white/30 transition-colors"
        >
          Start Game
        </button>
      ) : (
        <GameBoard
          snakeBody={getBody()}
          foodPosition={getFoodPosition()}
          headImage={currentGameMode.head}
          bodyImage={currentGameMode.body}
          foodImage={currentGameMode.food}
        />
      )}
    </div>
  );
}