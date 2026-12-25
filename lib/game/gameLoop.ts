import { useEffect, useRef, useCallback } from 'react';
import { SNAKE_SPEED } from '../config/constants';

interface GameLoopProps {
  gameOver: boolean;
  setGameOver: (isOver: boolean) => void;
  lastRenderTime: number;
  setLastRenderTime: (time: number) => void;
  update: () => void;
  draw: () => void;
  checkDeath: () => void;
  onGameOver: () => void;
}

export function useGameLoop({
  gameOver,
  setGameOver,
  lastRenderTime,
  setLastRenderTime,
  update,
  draw,
  checkDeath,
  onGameOver
}: GameLoopProps) {
  const animationFrameRef = useRef<number>();
  const isRunningRef = useRef(false);
  const propsRef = useRef({
    gameOver,
    lastRenderTime,
    update,
    draw,
    checkDeath,
    onGameOver,
    setLastRenderTime
  });

  // Update the ref when props change
  useEffect(() => {
    propsRef.current = {
      gameOver,
      lastRenderTime,
      update,
      draw,
      checkDeath,
      onGameOver,
      setLastRenderTime
    };
  }, [gameOver, lastRenderTime, update, draw, checkDeath, onGameOver, setLastRenderTime]);

  const main = useCallback((currentTime: number) => {
    const props = propsRef.current;
    
    if (props.gameOver) {
      props.onGameOver();
      return;
    }

    animationFrameRef.current = requestAnimationFrame(main);
    
    const secondsSinceLastRender = (currentTime - props.lastRenderTime) / 1000;
    if (secondsSinceLastRender < 1 / SNAKE_SPEED) return;

    props.setLastRenderTime(currentTime);
    props.update();
    props.draw();
    props.checkDeath();
  }, []);

  const start = useCallback(() => {
    if (isRunningRef.current) return;
    isRunningRef.current = true;
    animationFrameRef.current = requestAnimationFrame(main);
  }, [main]);

  const stop = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    isRunningRef.current = false;
  }, []);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return {
    start,
    stop
  };
}