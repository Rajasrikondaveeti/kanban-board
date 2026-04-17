import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { Board } from '../Board';

// Mock uuid
vi.mock('uuid', () => ({
  v4: () => 'test-uuid',
}));

// Mock dnd-kit (complex to test directly in unit tests)
vi.mock('@dnd-kit/core', async () => {
  const actual = await vi.importActual('@dnd-kit/core');
  return {
    ...actual as any,
    useSensor: () => ({}),
    useSensors: () => ([]),
  };
});

test('renders Kanban board with correct columns', () => {
  render(<Board />);
  
  expect(screen.getByText(/Product Development Board/i)).toBeInTheDocument();
  expect(screen.getByText(/Backlog/i)).toBeInTheDocument();
  expect(screen.getByText(/Done/i)).toBeInTheDocument();
});

test('renders dummy cards', () => {
  render(<Board />);
  
  expect(screen.getByText(/Research competitors/i)).toBeInTheDocument();
  expect(screen.getByText(/implementation plan/i)).toBeInTheDocument();
});
