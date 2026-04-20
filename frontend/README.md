# Kanban Board Frontend

A slick, professional, and minimalist Kanban board application built with Next.js. This project focuses on a premium UI/UX while maintaining a simple and effective feature set for project management.

## Features

- **Single Board Interface**: A focused environment for managing tasks.
- **Fixed Columns**: Five pre-defined columns (Backlog, To Do, In Progress, Review, Done) that can be renamed to suit your workflow.
- **Drag and Drop**: Intuitive interface for moving tasks between columns using `@dnd-kit`.
- **Card Management**: Easily add and delete cards with titles and detailed descriptions.
- **Premium Design**: A modern, responsive UI with a curated color palette and smooth animations powered by Framer Motion.
- **Responsive Layout**: Works seamlessly across different screen sizes.

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: CSS Modules with Vanilla CSS
- **State Management**: React Hooks (useState)
- **Drag and Drop**: @dnd-kit
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Testing**: Vitest (Unit) and Playwright (E2E)

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing

### Unit Tests
Run the unit test suite using Vitest:
```bash
npm test
```

### E2E Tests
Run the end-to-end integration tests using Playwright:
```bash
npm run e2e
```

## Architecture

The application is structured into functional components:
- **Board**: The main container that manages global state and drag-and-drop logic.
- **Column**: Represents a container for cards and handles column-specific actions like renaming.
- **Card**: Individual task items with drag functionality.
- **Modal**: A clean interface for adding new tasks to the board.

## Coding Standards

- Follows modern React and TypeScript best practices.
- Uses CSS Modules for scoped and maintainable styling.
- Prioritizes simplicity and visual excellence as per project strategy.
