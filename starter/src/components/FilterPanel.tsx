// ============================================
// COMPONENTE: FilterPanel (Veterinaria)
// ============================================

import React from 'react';
import { Category } from '../types';
import { categories } from '../data/items';

interface FilterPanelProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
  showOnlyAvailable: boolean;
  onAvailableChange: (value: boolean) => void;
  onClearFilters: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  selectedCategory,
  onCategoryChange,
  showOnlyAvailable,
  onAvailableChange,
  onClearFilters,
}) => {
  return (
    <div className="filter-panel">

      {/* 🐶 Selector de especie */}
      <div className="filter-group">
        <label htmlFor="category">Especie:</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value as Category)}
        >
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      {/* 🟢 Checkbox disponibilidad */}
      <div className="filter-group">
        <label>
          <input
            type="checkbox"
            checked={showOnlyAvailable}
            onChange={(e) => onAvailableChange(e.target.checked)}
          />
          Solo disponibles
        </label>
      </div>

      {/* 🔄 Botón limpiar */}
      <button onClick={onClearFilters} className="btn-clear">
        🔄 Limpiar filtros
      </button>

    </div>
  );
};