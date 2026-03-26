// ============================================
// COMPONENTE: ItemCard (Veterinaria)
// ============================================

import React from 'react';
import { Item } from '../types';

interface ItemCardProps {
  item: Item;
  onDelete?: (id: number) => void;
  onView?: (id: number) => void;
}

export const ItemCard: React.FC<ItemCardProps> = ({
  item,
  onDelete,
  onView,
}) => {
  return (
    <div className="item-card">
      
      {/* 🐾 Nombre */}
      <h3>{item.name}</h3>

      {/* 🐶 Especie (badge) */}
      <span className={`badge ${item.category}`}>
        {item.especie.toUpperCase()}
      </span>

      {/* 🧬 Raza */}
      <p><strong>Raza:</strong> {item.raza}</p>

      {/* 🎂 Edad */}
      <p><strong>Edad:</strong> {item.edad} años</p>

      {/* ⚖️ Peso (usando price) */}
      <p className="price">
        <strong>Peso:</strong> {item.price} kg
      </p>

      {/* ⭐ Estado de salud */}
      <p className="rating">
        ⭐ {item.rating}
      </p>

      {/* 🟢 Estado (renderizado condicional) */}
      {item.isAvailable ? (
        <span className="status available">🟢 Disponible</span>
      ) : (
        <span className="status unavailable">🔴 En tratamiento</span>
      )}

      {/* 🔘 Acciones */}
      <div className="actions">
        {onView && (
          <button onClick={() => onView(item.id)}>
            👁 Ver
          </button>
        )}

        {onDelete && (
          <button onClick={() => onDelete(item.id)}>
            🗑 Eliminar
          </button>
        )}
      </div>

    </div>
  );
};