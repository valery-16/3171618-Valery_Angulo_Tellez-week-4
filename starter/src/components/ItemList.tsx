// ============================================
// COMPONENTE: ItemList (Veterinaria)
// ============================================

import React from 'react';
import { Item } from '../types';
import { ItemCard } from './ItemCard';
import { EmptyState } from './EmptyState';

interface ItemListProps {
  items: Item[];
  isLoading?: boolean;
  error?: string | null;
  onDelete?: (id: number) => void;
  onView?: (id: number) => void;
  onClearFilters?: () => void;
}

export const ItemList: React.FC<ItemListProps> = ({
  items,
  isLoading = false,
  error = null,
  onDelete,
  onView,
  onClearFilters,
}) => {

  // 🌀 1. LOADING
  if (isLoading) {
    return <div className="loading">🐾 Cargando mascotas...</div>;
  }

  // ❌ 2. ERROR
  if (error) {
    return (
      <div className="error">
        <p>❌ {error}</p>
      </div>
    );
  }

  // 📭 3. ESTADO VACÍO
  if (items.length === 0) {
    return <EmptyState onClearFilters={onClearFilters} />;
  }

  // 📋 4. LISTA
  return (
    <div className="item-list">
      {items.map((item) => (
        <ItemCard
          key={item.id} // ✅ key única (importante)
          item={item}
          onDelete={onDelete}
          onView={onView}
        />
      ))}
    </div>
  );
};