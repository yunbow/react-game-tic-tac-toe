import type { Meta, StoryObj } from '@storybook/react';
import { StatusDisplay } from '../features/tic-tac-toe/components/StatusDisplay';

const meta: Meta<typeof StatusDisplay> = {
  title: 'Features/TicTacToe/StatusDisplay',
  component: StatusDisplay,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    currentPlayer: {
      control: 'select',
      options: ['o', 'x'],
    },
    status: {
      control: 'select',
      options: ['playing', 'won', 'draw'],
    },
    winner: {
      control: 'select',
      options: ['o', 'x'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const OTurn: Story = {
  args: {
    currentPlayer: 'o',
    status: 'playing',
  },
};

export const XTurn: Story = {
  args: {
    currentPlayer: 'x',
    status: 'playing',
  },
};

export const OWins: Story = {
  args: {
    currentPlayer: 'o',
    status: 'won',
    winner: 'o',
  },
};

export const XWins: Story = {
  args: {
    currentPlayer: 'x',
    status: 'won',
    winner: 'x',
  },
};

export const Draw: Story = {
  args: {
    currentPlayer: 'o',
    status: 'draw',
  },
};