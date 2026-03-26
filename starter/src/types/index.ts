// ============================================
// TIPOS E INTERFACES - VETERINARIA
// ============================================

export interface Item {
  id: number;
  name: string;
  especie: string;
  raza: string;
  edad: number;
  peso: number;
  category: string;
  price: number;
  rating: number;
  isAvailable: boolean;
  createdAt: string;
}

// 🐶 Categorías
export type Category =
  | 'all'
  | 'perro'
  | 'gato'
  | 'ave';

// 🔄 Opciones de ordenamiento
export type SortOption =
  | 'name-asc'
  | 'name-desc'
  | 'price-asc'
  | 'price-desc'
  | 'rating';

// 🎛️ Estado de filtros
export interface FilterState {
  searchTerm: string;
  category: Category;
  showOnlyAvailable: boolean;
  sortBy: SortOption;
  minPrice?: number;
  maxPrice?: number;
}