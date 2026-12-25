import { useState, useCallback, useEffect } from 'react';
import { Position } from '../utils/grid';

export function useKeyboardInput() {
  const [inputDirection, setInputDirection] = useState<Position>({ x: 0, y: 0 });
  const [lastInputDirection, setLastInputDirection] = useState<Position>({ x: 0, y: 0 });

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (lastInputDirection.y !== 0) break;
        setInputDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
        if (lastInputDirection.y !== 0) break;
        setInputDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
        if (lastInputDirection.x !== 0) break;
        setInputDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
        if (lastInputDirection.x !== 0) break;
        setInputDirection({ x: 1, y: 0 });
        break;
    }
  }, [lastInputDirection]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const getInputDirection = useCallback((): Position => {
    setLastInputDirection(inputDirection);
    return inputDirection;
  }, [inputDirection]);

  return {
    getInputDirection
  };
}