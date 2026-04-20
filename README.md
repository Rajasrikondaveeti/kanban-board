# Kanban Project

This repository contains a modern, slick, and professional Kanban board application built using an agent - Google Gemma 3 Flash.

## Overview

The Kanban Project is a minimalist task management tool designed with a focus on premium aesthetics and simple, effective functionality. It provides a single-board experience with renamable columns and a smooth drag-and-drop interface.

## Repository Structure

- `frontend/`: A Next.js 15 application containing the full Kanban board implementation.
- `strategy.md`: The original project strategy and requirements document.

## Key Features

- Single board with 5 fixed columns (renamable).
- Title and detail fields for task cards.
- Drag and drop task movement.
- Add and delete card functionality.
- Professional UI with a modern design system.
- Comprehensive unit and E2E testing.

## Getting Started

To get started with the application, navigate into the `frontend` directory and follow the instructions in the [frontend README](frontend/README.md).

```bash
cd frontend
npm install
npm run dev
```

## Strategy and Requirements

The project was developed based on the requirements outlined in the [strategy.md](strategy.md) file, which specifies the visual identity, functional scope, and technical standards for the application.

## Testing

The project includes:
- **Unit Tests**: Using Vitest and React Testing Library.
- **E2E Tests**: Using Playwright for full integration testing of the user flow.

Execute tests within the `frontend` directory:
- `npm test` (Unit)
- `npm run e2e` (E2E)
