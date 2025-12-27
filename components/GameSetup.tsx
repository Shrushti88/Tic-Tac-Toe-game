
import React, { useState } from 'react';
import { GameMode, Player, Difficulty, PlayerNames } from '../types';
import { Button } from './Button';

interface GameSetupProps {
  onComplete: (config: { mode: GameMode, difficulty: Difficulty | null, names: PlayerNames, symbol: Player }) => void;
}

export const GameSetup: React.FC<GameSetupProps> = ({ onComplete }) => {
  const [step, setStep] = useState<'MODE' | 'NAMES' | 'DIFFICULTY' | 'SYMBOL'>('MODE');
  const [mode, setMode] = useState<GameMode | null>(null);
  const [useCustomNames, setUseCustomNames] = useState<boolean | null>(null);
  const [names, setNames] = useState<PlayerNames>({ X: 'Player 1', O: 'Player 2' });
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);

  const handleModeSelect = (m: GameMode) => {
    setMode(m);
    setStep('NAMES');
  };

  const handleNameDecision = (custom: boolean) => {
    setUseCustomNames(custom);
    if (!custom) {
      if (mode === GameMode.SINGLE_PLAYER) {
        setNames({ X: 'Human', O: 'Computer' });
        setStep('DIFFICULTY');
      } else {
        setNames({ X: 'Player 1', O: 'Player 2' });
        setStep('SYMBOL');
      }
    }
  };

  const finalize = (symbol: Player) => {
    onComplete({ mode: mode!, difficulty, names, symbol });
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-md p-8 bg-white rounded-3xl shadow-xl border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <h1 className="text-3xl font-black text-slate-800 mb-2">Tic Tac Toe</h1>
        <p className="text-slate-500">
          {step === 'MODE' && "Select your game mode"}
          {step === 'NAMES' && "Would you like to enter custom names?"}
          {step === 'DIFFICULTY' && "Choose AI difficulty"}
          {step === 'SYMBOL' && "Choose your starting symbol"}
        </p>
      </div>

      {step === 'MODE' && (
        <div className="flex flex-col gap-4 w-full">
          <Button onClick={() => handleModeSelect(GameMode.SINGLE_PLAYER)}>
            <i className="fa-solid fa-robot"></i> Single Player
          </Button>
          <Button variant="outline" onClick={() => handleModeSelect(GameMode.TWO_PLAYER)}>
            <i className="fa-solid fa-users"></i> Two Players
          </Button>
        </div>
      )}

      {step === 'NAMES' && useCustomNames === null && (
        <div className="flex flex-col gap-4 w-full">
          <Button onClick={() => handleNameDecision(true)}>
            Yes, let's name players
          </Button>
          <Button variant="outline" onClick={() => handleNameDecision(false)}>
            No, use defaults
          </Button>
        </div>
      )}

      {step === 'NAMES' && useCustomNames === true && (
        <div className="flex flex-col gap-4 w-full">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">X Player Name</label>
              <input 
                type="text" 
                value={names.X} 
                onChange={e => setNames({...names, X: e.target.value})} 
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">O Player Name</label>
              <input 
                type="text" 
                value={names.O} 
                onChange={e => setNames({...names, O: e.target.value})} 
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <Button onClick={() => setStep(mode === GameMode.SINGLE_PLAYER ? 'DIFFICULTY' : 'SYMBOL')}>
            Continue
          </Button>
        </div>
      )}

      {step === 'DIFFICULTY' && (
        <div className="flex flex-col gap-3 w-full">
          <Button variant="outline" className="border-emerald-200 text-emerald-600 hover:bg-emerald-50" onClick={() => { setDifficulty(Difficulty.EASY); setStep('SYMBOL'); }}>
            Easy (Random)
          </Button>
          <Button variant="outline" className="border-amber-200 text-amber-600 hover:bg-amber-50" onClick={() => { setDifficulty(Difficulty.INTERMEDIATE); setStep('SYMBOL'); }}>
            Intermediate
          </Button>
          <Button variant="outline" className="border-rose-200 text-rose-600 hover:bg-rose-50" onClick={() => { setDifficulty(Difficulty.HARD); setStep('SYMBOL'); }}>
            Hard (Optimal)
          </Button>
        </div>
      )}

      {step === 'SYMBOL' && (
        <div className="flex flex-col gap-6 w-full items-center">
          <div className="flex gap-4 w-full">
            <Button className="flex-1 text-2xl h-20" onClick={() => finalize('X')} variant="outline">X</Button>
            <Button className="flex-1 text-2xl h-20" onClick={() => finalize('O')} variant="outline">O</Button>
          </div>
        </div>
      )}
    </div>
  );
};
