
export type Player = 'X' | 'O';
export type CellValue = Player | null;

export enum GameMode {
  SINGLE_PLAYER = 'SINGLE_PLAYER',
  TWO_PLAYER = 'TWO_PLAYER'
}

export enum Difficulty {
  EASY = 'EASY',
  INTERMEDIATE = 'INTERMEDIATE',
  HARD = 'HARD'
}

export interface PlayerNames {
  X: string;
  O: string;
}

export interface Score {
  X: number;
  O: number;
  Draw: number;
}

export interface GameState {
  board: CellValue[];
  isXNext: boolean;
  winner: Player | 'Draw' | null;
  winningLine: number[] | null;
  mode: GameMode | null;
  difficulty: Difficulty | null;
  humanSymbol: Player | null;
  isComputerThinking: boolean;
  currentLevel: number;
  isSuperLevel: boolean;
  scores: Score;
  playerNames: PlayerNames;
  matchWinner: string | null;
  showCelebration: boolean;
}
