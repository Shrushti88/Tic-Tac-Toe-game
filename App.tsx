
import React, { useState, useEffect, useCallback } from 'react';
import { GameMode, Player, GameState, CellValue, Difficulty, PlayerNames } from './types';
import { checkGameState, getBestMove } from './logic/gameLogic';
import { GameSetup } from './components/GameSetup';
import { Cell } from './components/Cell';
import { StatusDisplay } from './components/StatusDisplay';
import { Button } from './components/Button';
import { Celebration } from './components/Celebration';

const INITIAL_BOARD: CellValue[] = Array(9).fill(null);

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: INITIAL_BOARD,
    isXNext: true,
    winner: null,
    winningLine: null,
    mode: null,
    difficulty: null,
    humanSymbol: null,
    isComputerThinking: false,
    currentLevel: 1,
    isSuperLevel: false,
    scores: { X: 0, O: 0, Draw: 0 },
    playerNames: { X: 'Player 1', O: 'Player 2' },
    matchWinner: null,
    showCelebration: false
  });

  const handleSetupComplete = (config: { mode: GameMode, difficulty: Difficulty | null, names: PlayerNames, symbol: Player }) => {
    setGameState(prev => ({
      ...prev,
      mode: config.mode,
      difficulty: config.difficulty,
      playerNames: config.names,
      humanSymbol: config.symbol,
      isXNext: true // Start with X
    }));
  };

  const resetGame = () => {
    setGameState({
      board: INITIAL_BOARD,
      isXNext: true,
      winner: null,
      winningLine: null,
      mode: null,
      difficulty: null,
      humanSymbol: null,
      isComputerThinking: false,
      currentLevel: 1,
      isSuperLevel: false,
      scores: { X: 0, O: 0, Draw: 0 },
      playerNames: { X: 'Player 1', O: 'Player 2' },
      matchWinner: null,
      showCelebration: false
    });
  };

  const proceedToNextLevel = () => {
    setGameState(prev => {
      // Logic for match conclusion
      const nextLevelNum = prev.currentLevel + 1;
      let finalMatchWinner = null;
      let triggerSuper = false;

      // Check after level 3 or if super level just finished
      if (prev.isSuperLevel || nextLevelNum > 3) {
        if (prev.scores.X > prev.scores.O) finalMatchWinner = prev.playerNames.X;
        else if (prev.scores.O > prev.scores.X) finalMatchWinner = prev.playerNames.O;
        else triggerSuper = true;
      }

      if (finalMatchWinner) {
        return {
          ...prev,
          matchWinner: finalMatchWinner,
          showCelebration: true
        };
      }

      return {
        ...prev,
        board: INITIAL_BOARD,
        isXNext: true,
        winner: null,
        winningLine: null,
        currentLevel: triggerSuper ? prev.currentLevel : nextLevelNum,
        isSuperLevel: triggerSuper,
        isComputerThinking: false
      };
    });
  };

  const makeMove = useCallback((index: number) => {
    setGameState(prev => {
      if (prev.board[index] || prev.winner || prev.matchWinner) return prev;

      const newBoard = [...prev.board];
      const currentPlayer = prev.isXNext ? 'X' : 'O';
      newBoard[index] = currentPlayer;

      const { winner, line } = checkGameState(newBoard);
      
      const newScores = { ...prev.scores };
      if (winner) {
        if (winner === 'Draw') newScores.Draw += 1;
        else newScores[winner] += 1;
      }

      return {
        ...prev,
        board: newBoard,
        isXNext: !prev.isXNext,
        winner,
        winningLine: line,
        scores: newScores
      };
    });
  }, []);

  // Handle AI moves
  useEffect(() => {
    const { mode, board, isXNext, humanSymbol, winner, difficulty, matchWinner } = gameState;

    if (mode === GameMode.SINGLE_PLAYER && !winner && !matchWinner) {
      const currentPlayer = isXNext ? 'X' : 'O';
      
      if (currentPlayer !== humanSymbol) {
        setGameState(prev => ({ ...prev, isComputerThinking: true }));
        
        const delay = difficulty === Difficulty.HARD ? 400 : 800;
        const timeout = setTimeout(() => {
          const aiMove = getBestMove(board, currentPlayer, humanSymbol!, difficulty!);
          makeMove(aiMove);
          setGameState(prev => ({ ...prev, isComputerThinking: false }));
        }, delay);

        return () => clearTimeout(timeout);
      }
    }
  }, [gameState.isXNext, gameState.mode, gameState.winner, gameState.humanSymbol, gameState.difficulty, gameState.matchWinner, makeMove]);

  if (!gameState.mode) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <GameSetup onComplete={handleSetupComplete} />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 max-w-screen-sm mx-auto overflow-hidden">
      {gameState.showCelebration && gameState.matchWinner && (
        <Celebration winnerName={gameState.matchWinner} onReset={resetGame} />
      )}

      <div className="w-full flex justify-between items-center mb-6">
        <button 
          onClick={resetGame}
          className="text-slate-400 hover:text-indigo-600 font-semibold transition-colors flex items-center gap-2"
        >
          <i className="fa-solid fa-chevron-left"></i> Main Menu
        </button>
        <div className="px-4 py-1 bg-slate-100 rounded-full text-[10px] font-black text-slate-500 uppercase tracking-widest border border-slate-200">
          {gameState.mode === GameMode.SINGLE_PLAYER ? `AI: ${gameState.difficulty}` : 'PvP Match'}
        </div>
      </div>

      <StatusDisplay 
        winner={gameState.winner} 
        isXNext={gameState.isXNext} 
        mode={gameState.mode}
        humanSymbol={gameState.humanSymbol}
        isComputerThinking={gameState.isComputerThinking}
        names={gameState.playerNames}
        level={gameState.currentLevel}
        scores={gameState.scores}
        isSuperLevel={gameState.isSuperLevel}
      />

      <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8">
        {gameState.board.map((cell, i) => (
          <Cell 
            key={i}
            value={cell}
            onClick={() => makeMove(i)}
            isWinning={gameState.winningLine?.includes(i) ?? false}
            disabled={gameState.isComputerThinking || !!gameState.winner || !!gameState.matchWinner}
          />
        ))}
      </div>

      <div className="flex flex-col gap-4 w-full">
        {gameState.winner && !gameState.matchWinner && (
          <Button variant="secondary" onClick={proceedToNextLevel} className="w-full py-4 text-xl">
            {gameState.currentLevel < 3 && !gameState.isSuperLevel ? 'Next Level' : 'Finish Match'}
          </Button>
        )}
      </div>

      <footer className="mt-8 text-slate-300 text-[10px] font-bold uppercase tracking-widest flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
          <span>{gameState.playerNames.X} (X)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-500"></div>
          <span>{gameState.playerNames.O} (O)</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
