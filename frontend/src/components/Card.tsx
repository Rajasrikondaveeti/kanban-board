'use client';

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import styles from './Card.module.css';
import { Card as CardType } from '@/types/kanban';

interface CardProps {
  card: CardType;
  onDelete: (id: string) => void;
}

export const Card: React.FC<CardProps> = ({ card, onDelete }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={styles.card}
    >
      <div className={styles.cardHeader}>
        <h3 className={styles.title}>{card.title}</h3>
        <button 
          className={styles.deleteButton}
          onClick={(e) => {
            e.stopPropagation();
            onDelete(card.id);
          }}
          title="Delete card"
        >
          <Trash2 size={16} />
        </button>
      </div>
      <p className={styles.details}>{card.details}</p>
    </motion.div>
  );
};
