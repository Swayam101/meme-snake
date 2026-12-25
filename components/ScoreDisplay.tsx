'use client';

interface ScoreDisplayProps {
  score: number;
}

export default function ScoreDisplay({ score }: ScoreDisplayProps) {
  return (
    <div className="score-elem text-3xl text-center">
      {score}
    </div>
  );
}