
import React from 'react';
import { Player } from '../types';

interface CellProps {
  value: Player | null;
  onClick: () => void;
  isWinning: boolean;
  disabled: boolean;
}

export const Cell: React.FC<CellProps> = ({ value, onClick, isWinning, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || !!value}
      className={`
        h-24 w-24 md:h-32 md:w-32 
        flex items-center justify-center 
        text-4xl md:text-6xl font-black rounded-2xl
        transition-all duration-300
        ${!value && !disabled ? 'bg-white hover:bg-slate-100 shadow-sm cursor-pointer' : 'cursor-default'}
        ${isWinning ? 'bg-emerald-100 text-emerald-600 scale-105 z-10' : 'bg-white text-slate-700'}
        ${value === 'X' ? 'text-indigo-600' : 'text-amber-500'}
        border-2 ${isWinning ? 'border-emerald-500' : 'border-slate-100 shadow-sm'}
      `}
    >
      {value && (
        <span className="animate-in zoom-in duration-300">
          {value}
        </span>
      )}
    </button>
  );
};
