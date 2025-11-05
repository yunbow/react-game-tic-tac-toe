import React from 'react';
import { Cell } from '../../../../components/Cell';
import { GameBoardProps } from '../../types';
import styles from './GameBoard.module.css';

export const GameBoard: React.FC<GameBoardProps> = ({ board, onCellClick, winningLine = [] }) => {
  return (
    <div className={styles.gameBoard}>
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          onClick={() => onCellClick(index)}
          isWinning={winningLine.includes(index)}
        />
      ))}
    </div>
  );
};