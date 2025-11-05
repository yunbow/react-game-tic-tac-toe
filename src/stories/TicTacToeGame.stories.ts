import type { Meta, StoryObj } from '@storybook/react';
import { TicTacToeGame } from '../features/tic-tac-toe/TicTacToeGame';

const meta: Meta<typeof TicTacToeGame> = {
  title: 'Features/TicTacToeGame',
  component: TicTacToeGame,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};