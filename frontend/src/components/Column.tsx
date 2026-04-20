'use client';

import React, { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import styles from './Column.module.css';
import { Card } from './Card';
import { Column as ColumnType, Card as CardType } from '@/types/kanban';

interface ColumnProps {
  column: ColumnType;
  cards: CardType[];
  onRename: (id: string, newTitle: string) => void;
  onAddCard: (columnId: string) => void;
  onDeleteCard: (cardId: string) => void;
}

export const Column: React.FC<ColumnProps> = ({ 
  column, 
  cards, 
  onRename, 
  onAddCard, 
  onDeleteCard 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(column.title);

  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  const handleRename = () => {
    if (title.trim() && title !== column.title) {
      onRename(column.id, title);
    }
    setIsEditing(false);
  };

  return (
    <div className={styles.column} aria-label={`${column.title} column`}>
      <div className={styles.columnHeader}>
        {isEditing ? (
          <input
            autoFocus
            className={styles.editTitle}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleRename}
            onKeyDown={(e) => e.key === 'Enter' && handleRename()}
          />
        ) : (
          <h2 className={styles.columnTitle} onClick={() => setIsEditing(true)}>
            {column.title}
            <span className={styles.cardCount}>{cards.length}</span>
          </h2>
        )}
      </div>

      <div ref={setNodeRef} className={styles.cardList}>
        <SortableContext 
          items={column.cardIds} 
          strategy={verticalListSortingStrategy}
        >
          <AnimatePresence>
            {cards.map((card) => (
              <Card 
                key={card.id} 
                card={card} 
                onDelete={onDeleteCard} 
              />
            ))}
          </AnimatePresence>
        </SortableContext>
      </div>

      <div className={styles.columnFooter}>
        <button className={styles.addCardButton} onClick={() => onAddCard(column.id)}>
          <Plus size={18} />
          Add Card
        </button>
      </div>
    </div>
  );
};
