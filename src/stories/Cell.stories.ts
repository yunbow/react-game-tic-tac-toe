import type { Meta, StoryObj } from '@storybook/react';
import { Cell } from '../components/Cell';

const meta: Meta<typeof Cell> = {
  title: 'Components/Cell',
  component: Cell,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' },
    value: {
      control: 'select',
      options: ['', 'o', 'x'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {
    value: '',
  },
};

export const WithO: Story = {
  args: {
    value: 'o',
  },
};

export const WithX: Story = {
  args: {
    value: 'x',
  },
};

export const WinningO: Story = {
  args: {
    value: 'o',
    isWinning: true,
  },
};

export const WinningX: Story = {
  args: {
    value: 'x',
    isWinning: true,
  },
};