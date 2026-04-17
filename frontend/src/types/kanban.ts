import { v4 as uuidv4 } from 'uuid';

export interface Card {
  id: string;
  title: string;
  details: string;
}

export interface Column {
  id: string;
  title: string;
  cardIds: string[];
}

export interface BoardData {
  cards: Record<string, Card>;
  columns: Record<string, Column>;
  columnOrder: string[];
}

export const INITIAL_DATA: BoardData = {
  cards: {
    'card-1': { id: 'card-1', title: 'Research competitors', details: 'Analyze top 3 project management tools' },
    'card-2': { id: 'card-2', title: 'Design system', details: 'Create initial color palette and typography' },
    'card-3': { id: 'card-3', title: 'Setup project', details: 'Initialize Next.js and Tailwind (or CSS modules)' },
    'card-4': { id: 'card-4', title: 'Draft strategy.md', details: 'Document requirements and strategy' },
    'card-5': { id: 'card-5', title: 'Implementation Plan', details: 'Create detailed plan for review' },
  },
  columns: {
    'column-1': { id: 'column-1', title: 'Backlog', cardIds: ['card-1', 'card-2'] },
    'column-2': { id: 'column-2', title: 'To Do', cardIds: ['card-3'] },
    'column-3': { id: 'column-3', title: 'In Progress', cardIds: ['card-4'] },
    'column-4': { id: 'column-4', title: 'Review', cardIds: ['card-5'] },
    'column-5': { id: 'column-5', title: 'Done', cardIds: [] },
  },
  columnOrder: ['column-1', 'column-2', 'column-3', 'column-4', 'column-5'],
};
