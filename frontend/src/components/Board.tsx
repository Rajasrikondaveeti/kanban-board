'use client';

import React, { useState, useEffect } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  DefaultAnnouncements,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable';
import { v4 as uuidv4 } from 'uuid';
import { Layout, Plus } from 'lucide-react';
import styles from './Board.module.css';
import { Column } from './Column';
import { Card } from './Card';
import { Modal } from './Modal';
import { INITIAL_DATA, BoardData, Card as CardType } from '@/types/kanban';

export const Board: React.FC = () => {
  const [data, setData] = useState<BoardData>(INITIAL_DATA);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targetColumnId, setTargetColumnId] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveCardId(event.active.id as string);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the containers
    const activeContainer = findContainer(activeId);
    const overContainer = findContainer(overId);

    if (!activeContainer || !overContainer || activeContainer === overContainer) {
      return;
    }

    setData((prev) => {
      const activeItems = prev.columns[activeContainer].cardIds;
      const overItems = prev.columns[overContainer].cardIds;

      const activeIndex = activeItems.indexOf(activeId);
      const overIndex = overItems.indexOf(overId);

      let newIndex;
      if (overId in prev.columns) {
        newIndex = overItems.length + 1;
      } else {
        const isBelowLastItem = over && overIndex === overItems.length - 1;
        const modifier = isBelowLastItem ? 1 : 0;
        newIndex = overIndex >= 0 ? overIndex + modifier : overItems.length + 1;
      }

      return {
        ...prev,
        columns: {
          ...prev.columns,
          [activeContainer]: {
            ...prev.columns[activeContainer],
            cardIds: activeItems.filter((id) => id !== activeId),
          },
          [overContainer]: {
            ...prev.columns[overContainer],
            cardIds: [
              ...overItems.slice(0, newIndex),
              activeId,
              ...overItems.slice(newIndex, overItems.length),
            ],
          },
        },
      };
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) {
      setActiveCardId(null);
      return;
    }

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeContainer = findContainer(activeId);
    const overContainer = findContainer(overId);

    if (!activeContainer || !overContainer || activeContainer !== overContainer) {
      setActiveCardId(null);
      return;
    }

    const activeIndex = data.columns[activeContainer].cardIds.indexOf(activeId);
    const overIndex = data.columns[overContainer].cardIds.indexOf(overId);

    if (activeIndex !== overIndex) {
      setData((prev) => ({
        ...prev,
        columns: {
          ...prev.columns,
          [activeContainer]: {
            ...prev.columns[activeContainer],
            cardIds: arrayMove(prev.columns[activeContainer].cardIds, activeIndex, overIndex),
          },
        },
      }));
    }

    setActiveCardId(null);
  };

  const findContainer = (id: string) => {
    if (id in data.columns) return id;
    return Object.keys(data.columns).find((key) => data.columns[key].cardIds.includes(id));
  };

  const handleRenameColumn = (columnId: string, newTitle: string) => {
    setData((prev) => ({
      ...prev,
      columns: {
        ...prev.columns,
        [columnId]: { ...prev.columns[columnId], title: newTitle },
      },
    }));
  };

  const handleAddCard = (columnId: string) => {
    setTargetColumnId(columnId);
    setIsModalOpen(true);
  };

  const submitNewCard = (title: string, details: string) => {
    if (!targetColumnId) return;
    
    const newCard: CardType = {
      id: `card-${uuidv4()}`,
      title,
      details: details || '',
    };

    setData((prev) => ({
      ...prev,
      cards: { ...prev.cards, [newCard.id]: newCard },
      columns: {
        ...prev.columns,
        [targetColumnId]: {
          ...prev.columns[targetColumnId],
          cardIds: [...prev.columns[targetColumnId].cardIds, newCard.id],
        },
      },
    }));
    
    setTargetColumnId(null);
  };

  const handleDeleteCard = (cardId: string) => {
    setData((prev) => {
      const newCards = { ...prev.cards };
      delete newCards[cardId];

      const newColumns = { ...prev.columns };
      Object.keys(newColumns).forEach((colId) => {
        newColumns[colId] = {
          ...newColumns[colId],
          cardIds: newColumns[colId].cardIds.filter((id) => id !== cardId),
        };
      });

      return { ...prev, cards: newCards, columns: newColumns };
    });
  };

  if (!mounted) return null;

  return (
    <div className={styles.boardContainer}>
      <header className={styles.header}>
        <div className={styles.title}>
          <Layout size={28} color="var(--blue-primary)" style={{ marginRight: 12, verticalAlign: 'middle' }} />
          Product Development Board
        </div>
        <div className={styles.actions}>
          <span style={{ color: 'var(--gray-text)', fontSize: 14 }}>MVP Version 1.0</span>
        </div>
      </header>

      <div className={styles.board}>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          {data.columnOrder.map((columnId) => {
            const column = data.columns[columnId];
            const cards = column.cardIds.map((id) => data.cards[id]);

            return (
              <Column
                key={column.id}
                column={column}
                cards={cards}
                onRename={handleRenameColumn}
                onAddCard={handleAddCard}
                onDeleteCard={handleDeleteCard}
              />
            );
          })}
          <DragOverlay>
            {activeCardId ? (
              <Card 
                card={data.cards[activeCardId]} 
                onDelete={() => {}} 
              />
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={submitNewCard}
        columnTitle={targetColumnId ? data.columns[targetColumnId].title : ''}
      />
    </div>
  );
};
