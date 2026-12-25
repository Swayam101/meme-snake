import { useState, useCallback } from 'react';
import { Position, equalPositions } from '../utils/grid';

export function useSnake() {
  const [snakeBody, setSnakeBody] = useState<Position[]>([{ x: 11, y: 11 }]);
  const [newSegments, setNewSegments] = useState(0);

  const update = useCallback((inputDirection: Position) => {
    setSnakeBody(prevBody => {
      const newBody = [...prevBody];
      
      // Add new segments if any
      const segmentsToAdd = newSegments;
      for (let i = 0; i < segmentsToAdd; i++) {
        newBody.push({ ...newBody[newBody.length - 1] });
      }
      
      // Move snake body
      for (let i = newBody.length - 2; i >= 0; i--) {
        newBody[i + 1] = { ...newBody[i] };
      }
      
      // Move head
      newBody[0].x += inputDirection.x;
      newBody[0].y += inputDirection.y;
      
      return newBody;
    });
    
    setNewSegments(0);
  }, [newSegments]);

  const expand = useCallback((amount: number) => {
    setNewSegments(prev => prev + amount);
  }, []);

  const onSnake = useCallback((position: Position, { ignoreHead = false } = {}): boolean => {
    return snakeBody.some((segment, index) => {
      if (ignoreHead && index === 0) return false;
      return equalPositions(segment, position);
    });
  }, [snakeBody]);

  const getHead = useCallback((): Position => {
    return snakeBody[0];
  }, [snakeBody]);

  const hasSelfCollision = useCallback((): boolean => {
    return onSnake(snakeBody[0], { ignoreHead: true });
  }, [snakeBody, onSnake]);

  const getBody = useCallback((): Position[] => {
    return snakeBody;
  }, [snakeBody]);

  const reset = useCallback(() => {
    setSnakeBody([{ x: 11, y: 11 }]);
    setNewSegments(0);
  }, []);

  return {
    update,
    expand,
    onSnake,
    getHead,
    hasSelfCollision,
    getBody,
    reset
  };
}