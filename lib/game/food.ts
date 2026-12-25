import { useState, useCallback, useEffect } from 'react';
import { Position, randomGridPosition } from '../utils/grid';
import { EXPANSION_RATE } from '../config/constants';

export function useFood(onSnake: (position: Position) => boolean) {
  const [position, setPosition] = useState<Position>({ x: 1, y: 1 });
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Initialize food position after mount
    let newFoodPosition: Position;
    do {
      newFoodPosition = randomGridPosition();
    } while (onSnake(newFoodPosition));
    setPosition(newFoodPosition);
    setIsInitialized(true);
  }, [onSnake]);

  const update = useCallback((expandSnake: (amount: number) => void): boolean => {
    if (!isInitialized) return false;
    
    if (onSnake(position)) {
      expandSnake(EXPANSION_RATE);
      
      // Find new position that's not on snake
      let newFoodPosition: Position;
      do {
        newFoodPosition = randomGridPosition();
      } while (onSnake(newFoodPosition));
      
      setPosition(newFoodPosition);
      return true;
    }
    return false;
  }, [position, onSnake, isInitialized]);

  const getPosition = useCallback((): Position => {
    return position;
  }, [position]);

  const reset = useCallback(() => {
    let newFoodPosition: Position;
    do {
      newFoodPosition = randomGridPosition();
    } while (onSnake(newFoodPosition));
    setPosition(newFoodPosition);
  }, [onSnake]);

  return {
    update,
    getPosition,
    reset
  };
}