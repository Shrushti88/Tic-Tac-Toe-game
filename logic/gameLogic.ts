
import { Player, CellValue, Difficulty } from '../types';

export const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

export const checkGameState = (board: CellValue[]) => {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  if (board.every(cell => cell !== null)) {
    return { winner: 'Draw' as const, line: null };
  }
  return { winner: null, line: null };
};

const minimax = (board: CellValue[], depth: number, isMaximizing: boolean, aiSymbol: Player, humanSymbol: Player): number => {
  const result = checkGameState(board).winner;
  if (result === aiSymbol) return 10 - depth;
  if (result === humanSymbol) return depth - 10;
  if (result === 'Draw') return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = aiSymbol;
        const score = minimax(board, depth + 1, false, aiSymbol, humanSymbol);
        board[i] = null;
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = humanSymbol;
        const score = minimax(board, depth + 1, true, aiSymbol, humanSymbol);
        board[i] = null;
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
};

export const getBestMove = (board: CellValue[], aiSymbol: Player, humanSymbol: Player, difficulty: Difficulty): number => {
  const availableMoves = board.map((val, idx) => val === null ? idx : null).filter((val): val is number => val !== null);

  if (difficulty === Difficulty.EASY) {
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
  }

  if (difficulty === Difficulty.INTERMEDIATE) {
    // 1. Can AI win?
    for (const move of availableMoves) {
      const tempBoard = [...board];
      tempBoard[move] = aiSymbol;
      if (checkGameState(tempBoard).winner === aiSymbol) return move;
    }
    // 2. Can AI block Human?
    for (const move of availableMoves) {
      const tempBoard = [...board];
      tempBoard[move] = humanSymbol;
      if (checkGameState(tempBoard).winner === humanSymbol) return move;
    }
    // 3. Fallback to center/corners or random
    if (board[4] === null) return 4;
    const corners = [0, 2, 6, 8].filter(c => board[c] === null);
    if (corners.length > 0) return corners[Math.floor(Math.random() * corners.length)];
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
  }

  // HARD MODE: Minimax
  let bestScore = -Infinity;
  let move = -1;
  const tempBoard = [...board];
  for (let i = 0; i < 9; i++) {
    if (tempBoard[i] === null) {
      tempBoard[i] = aiSymbol;
      const score = minimax(tempBoard, 0, false, aiSymbol, humanSymbol);
      tempBoard[i] = null;
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
};
