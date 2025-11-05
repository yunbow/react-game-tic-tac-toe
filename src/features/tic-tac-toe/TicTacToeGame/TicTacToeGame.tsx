import React from 'react';
import { StatusDisplay } from '../components/StatusDisplay';
import { GameBoard } from '../components/GameBoard';
import { Button } from '../../../components/Button';
import { useTicTacToe } from '../useTicTacToe';
import styles from './TicTacToeGame.module.css';

export const TicTacToeGame: React.FC = () => {
  const { board, currentPlayer, status, winner, winningLine, handleCellClick, resetGame } = useTicTacToe();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>マルバツゲーム</h1>
      <StatusDisplay
        currentPlayer={currentPlayer}
        status={status}
        winner={winner}
      />
      <GameBoard
        board={board}
        onCellClick={handleCellClick}
        winningLine={winningLine}
      />
      <Button onClick={resetGame}>
        リスタート
      </Button>
    </div>
  );
};