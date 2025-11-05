import React from 'react';
import { StatusDisplayProps } from '../../types';
import styles from './StatusDisplay.module.css';

export const StatusDisplay: React.FC<StatusDisplayProps> = ({ currentPlayer, status, winner }) => {
  const getMessage = () => {
    if (status === 'won' && winner) {
      return `${winner === 'o' ? '○' : '×'}の勝ち！`;
    }
    if (status === 'draw') {
      return '引き分け！';
    }
    return `${currentPlayer === 'o' ? '○' : '×'}の番です`;
  };

  return (
    <div className={styles.status}>
      {getMessage()}
    </div>
  );
};