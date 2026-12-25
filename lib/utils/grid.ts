import { GRID_SIZE } from '../config/constants';

export interface Position {
  x: number;
  y: number;
}

export function randomGridPosition(): Position {
  return {
    x: Math.floor(Math.random() * GRID_SIZE) + 1,
    y: Math.floor(Math.random() * GRID_SIZE) + 1
  };
}

export function outsideGrid(position: Position): boolean {
  return (
    position.x < 1 || position.x > GRID_SIZE ||
    position.y < 1 || position.y > GRID_SIZE
  );
}

export function equalPositions(pos1: Position, pos2: Position): boolean {
  return pos1.x === pos2.x && pos1.y === pos2.y;
}