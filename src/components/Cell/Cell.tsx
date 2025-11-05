import React from 'react';
import styles from './Cell.module.css';

export type CellValue = 'o' | 'x' | '';

export interface CellProps {
  value: CellValue;
  onClick: () => void;
  isWinning?: boolean;
}

export const Cell: React.FC<CellProps> = ({ value, onClick, isWinning = false }) => {
  const cellClass = [
    styles.cell,
    value && styles[value],
    isWinning && styles.win
  ].filter(Boolean).join(' ');

  return (
    <div className={cellClass} onClick={onClick}>
      {value === 'o' ? '○' : value === 'x' ? '×' : ''}
    </div>
  );
};