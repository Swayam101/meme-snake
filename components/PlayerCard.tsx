'use client';

import { useState, useEffect } from 'react';

interface PlayerCardProps {
  highScore: number;
  currentScore: number;
  onUpdateScore: (score: number) => void;
}

export default function PlayerCard({ highScore, currentScore, onUpdateScore }: PlayerCardProps) {
  const [name, setName] = useState<string>('');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const savedName = localStorage.getItem('name');
    if (savedName) {
      setName(savedName);
      setIsInitialized(true);
    } else {
      const userName = prompt('Enter Your Name');
      if (userName) {
        setName(userName);
        localStorage.setItem('name', userName);
        setIsInitialized(true);
      } else {
        // Reload if no name provided
        window.location.reload();
      }
    }
  }, []);

  const randomNumber = Math.random() * (100 - 1) + 1;

  if (!isInitialized) {
    return null;
  }

  return (
    <div className="card absolute left-[80%] backdrop-blur-md rounded-md flex flex-col items-center text-white font-['Proza_Libre']">
      <img 
        src={`https://robohash.org/${randomNumber}`} 
        alt="Player Avatar"
        className="w-20 h-20 rounded-full mb-2"
      />
      <p className="card__name mt-4 text-1.5em text-gray-400">{name}</p>
      <div className="grid-container mt-4">
        <div className="grid-child-posts text-blue-400">
          <div>High-Score:</div>
          <div>{highScore}</div>
          <div>Current-Score:</div>
          <div className="score-elem text-3xl text-center">{currentScore}</div>
        </div>
      </div>
    </div>
  );
}