import type { Meta, StoryObj } from '@storybook/react';
import { GameBoard } from '../features/tic-tac-toe/components/GameBoard';

const meta: Meta<typeof GameBoard> = {
  title: 'Features/TicTacToe/GameBoard',
  component: GameBoard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onCellClick: { action: 'cell clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {
    board: ['', '', '', '', '', '', '', '', ''],
  },
};

export const InProgress: Story = {
  args: {
    board: ['o', '', 'x', '', 'x', '', 'o', '', ''],
  },
};

export const WithWinningLine: Story = {
  args: {
    board: ['o', 'o', 'o', '', 'x', '', 'x', '', ''],
    winningLine: [0, 1, 2],
  },
};

export const Draw: Story = {
  args: {
    board: ['o', 'x', 'o', 'x', 'x', 'o', 'x', 'o', 'x'],
  },
};