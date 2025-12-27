
import React, { useEffect, useState } from 'react';

interface CelebrationProps {
  winnerName: string;
  onReset: () => void;
}

export const Celebration: React.FC<CelebrationProps> = ({ winnerName, onReset }) => {
  const [particles, setParticles] = useState<{ id: number; char: string; left: string; top: string; delay: string; }[]>([]);

  useEffect(() => {
    const emojis = ['🎉', '🎈', '🎊', '✨', '🏆', '⭐'];
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      char: emojis[Math.floor(Math.random() * emojis.length)],
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-sm animate-in fade-in duration-500">
      {particles.map(p => (
        <div 
          key={p.id} 
          className="absolute text-4xl animate-bounce" 
          style={{ left: p.left, top: p.top, animationDelay: p.delay }}
        >
          {p.char}
        </div>
      ))}
      
      <div className="relative z-10 text-center p-8 bg-white rounded-3xl shadow-2xl scale-110 animate-in zoom-in-50 duration-500">
        <h1 className="text-5xl font-black text-indigo-600 mb-4 drop-shadow-sm">
          MATCH OVER!
        </h1>
        <h2 className="text-3xl font-bold text-slate-800 mb-8 uppercase tracking-wide">
          {winnerName} WON THE GAME!
        </h2>
        <div className="flex gap-4 justify-center">
          <button 
            onClick={onReset}
            className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-black hover:bg-indigo-700 transition-all hover:scale-105 active:scale-95"
          >
            START NEW MATCH
          </button>
        </div>
      </div>
    </div>
  );
};
