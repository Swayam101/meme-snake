'use client';

import { Position } from '../lib/utils/grid';

interface GameBoardProps {
  snakeBody: Position[];
  foodPosition: Position;
  headImage: string;
  bodyImage: string;
  foodImage: string;
}

export default function GameBoard({ 
  snakeBody, 
  foodPosition, 
  headImage, 
  bodyImage, 
  foodImage 
}: GameBoardProps) {
  return (
    <div className="game-board bg-white/10 shadow-2xl border-t border-white/50 backdrop-blur-sm w-[100vmin] h-[100vmin] grid grid-rows-[repeat(21,1fr)] grid-cols-[repeat(21,1fr)] font-['Proza_Libre']">
      {snakeBody.map((segment, index) => (
        <div
          key={`snake-${index}`}
          className={index === 0 ? 'snake-head bg-cover bg-center bg-no-repeat' : 'snake bg-cover bg-no-repeat bg-center'}
          style={{
            gridRowStart: segment.y,
            gridColumnStart: segment.x,
            backgroundImage: index === 0 ? headImage : bodyImage
          }}
        />
      ))}
      
      <div
        key="food"
        className="simple-food bg-cover bg-no-repeat bg-center"
        style={{
          gridRowStart: foodPosition.y,
          gridColumnStart: foodPosition.x,
          backgroundImage: foodImage
        }}
      />
    </div>
  );
}