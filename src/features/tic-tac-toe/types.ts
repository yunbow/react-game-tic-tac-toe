import { CellValue } from '../../components/Cell';

export type Player = 'o' | 'x';

export type GameBoard = [
  CellValue, CellValue, CellValue,
  CellValue, CellValue, CellValue,
  CellValue, CellValue, CellValue
];

export type GameStatus = 'playing' | 'won' | 'draw';

export interface GameState {
  board: GameBoard;
  currentPlayer: Player;
  status: GameStatus;
  winner?: Player;
  winningLine?: number[];
}

export interface StatusDisplayProps {
  currentPlayer: Player;
  status: GameStatus;
  winner?: Player;
}

export interface GameBoardProps {
  board: GameBoard;
  onCellClick: (index: number) => void;
  winningLine?: number[];
}