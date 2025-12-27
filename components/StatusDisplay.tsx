
import React from 'react';
import { Player, GameMode, PlayerNames, Score } from '../types';

interface StatusDisplayProps {
  winner: Player | 'Draw' | null;
  isXNext: boolean;
  mode: GameMode;
  humanSymbol: Player | null;
  isComputerThinking: boolean;
  names: PlayerNames;
  level: number;
  scores: Score;
  isSuperLevel: boolean;
}

export const StatusDisplay: React.FC<StatusDisplayProps> = ({ 
  winner, 
  isXNext, 
  mode, 
  humanSymbol,
  isComputerThinking,
  names,
  level,
  scores,
  isSuperLevel
}) => {
  const currentPlayer = isXNext ? 'X' : 'O';
  const currentName = names[currentPlayer];

  return (
    <div className="w-full flex flex-col items-center mb-6">
      <div className="flex w-full justify-between items-center mb-6 px-4">
        <div className="flex flex-col items-center p-3 bg-white rounded-2xl shadow-sm border border-slate-100 min-w-[100px]">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Level</span>
          <span className={`text-xl font-black ${isSuperLevel ? 'text-rose-500 animate-pulse' : 'text-slate-700'}`}>
            {isSuperLevel ? 'SUPER' : level}
          </span>
        </div>
        
        <div className="flex items-center gap-4 text-slate-700 font-black">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-slate-400 uppercase">{names.X}</span>
            <span className="text-2xl text-indigo-600">{scores.X}</span>
          </div>
          <span className="text-slate-300">vs</span>
          <div className="flex flex-col items-start">
            <span className="text-[10px] text-slate-400 uppercase">{names.O}</span>
            <span className="text-2xl text-amber-500">{scores.O}</span>
          </div>
        </div>

        <div className="flex flex-col items-center p-3 bg-white rounded-2xl shadow-sm border border-slate-100 min-w-[100px]">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Draws</span>
          <span className="text-xl font-black text-slate-700">{scores.Draw}</span>
        </div>
      </div>

      <div className="flex flex-col items-center">
        {winner ? (
          <div className="text-center animate-bounce mt-2">
            <h2 className={`text-3xl font-black ${winner === 'Draw' ? 'text-slate-600' : (winner === 'X' ? 'text-indigo-600' : 'text-amber-500')}`}>
              {winner === 'Draw' ? "Level Draw!" : `${names[winner]} Wins Level!`}
            </h2>
          </div>
        ) : (
          <div className="flex items-center gap-4 bg-white px-8 py-3 rounded-full shadow-sm border border-slate-100">
            <div className={`w-3 h-3 rounded-full animate-pulse ${isXNext ? 'bg-indigo-600' : 'bg-amber-500'}`}></div>
            <span className="text-lg font-bold text-slate-700">
              {isComputerThinking ? (
                <span className="flex items-center gap-2">
                  <i className="fa-solid fa-spinner animate-spin text-sm"></i> AI is thinking...
                </span>
              ) : (
                `${currentName}'s Turn`
              )}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
