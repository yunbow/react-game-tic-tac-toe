import { useState, useCallback } from 'react';
import { Player, GameBoard, GameStatus, GameState } from './types';

const WINNING_CONDITIONS = [
  [0, 1, 2], // 上段横
  [3, 4, 5], // 中段横
  [6, 7, 8], // 下段横
  [0, 3, 6], // 左列縦
  [1, 4, 7], // 中列縦
  [2, 5, 8], // 右列縦
  [0, 4, 8], // 対角線（左上から右下）
  [2, 4, 6]  // 対角線（右上から左下）
];

const createEmptyBoard = (): GameBoard => [
  '', '', '',
  '', '', '',
  '', '', ''
];

export const useTicTacToe = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: createEmptyBoard(),
    currentPlayer: 'o',
    status: 'playing'
  });

  const checkWinner = useCallback((board: GameBoard): { winner: Player | null; winningLine: number[] | null } => {
    for (const condition of WINNING_CONDITIONS) {
      const [a, b, c] = condition;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a] as Player, winningLine: condition };
      }
    }
    return { winner: null, winningLine: null };
  }, []);

  const handleCellClick = useCallback((index: number) => {
    setGameState((prev) => {
      // ゲームが終了しているか、既にクリックされたセルの場合は何もしない
      if (prev.status !== 'playing' || prev.board[index] !== '') {
        return prev;
      }

      // 新しいボードを作成
      const newBoard = [...prev.board] as GameBoard;
      newBoard[index] = prev.currentPlayer;

      // 勝利判定
      const { winner, winningLine } = checkWinner(newBoard);

      if (winner) {
        return {
          ...prev,
          board: newBoard,
          status: 'won' as GameStatus,
          winner,
          winningLine: winningLine || undefined
        };
      }

      // 引き分け判定
      if (!newBoard.includes('')) {
        return {
          ...prev,
          board: newBoard,
          status: 'draw' as GameStatus
        };
      }

      // プレイヤーの交代
      return {
        ...prev,
        board: newBoard,
        currentPlayer: prev.currentPlayer === 'o' ? 'x' : 'o'
      };
    });
  }, [checkWinner]);

  const resetGame = useCallback(() => {
    setGameState({
      board: createEmptyBoard(),
      currentPlayer: 'o',
      status: 'playing'
    });
  }, []);

  return {
    ...gameState,
    handleCellClick,
    resetGame
  };
};