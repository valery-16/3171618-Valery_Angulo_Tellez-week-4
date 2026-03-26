// ============================================
// DATOS MOCK - VETERINARIA
// ============================================

import { Item } from '../types';

// Lista de mascotas
export const items: Item[] = [
  {
    id: 1,
    name: 'Firulais',
    especie: 'perro',
    raza: 'Labrador',
    edad: 5,
    peso: 20,
    category: 'perro',
    price: 20, // usamos peso como "price"
    rating: 4.5, // estado de salud
    isAvailable: true,
    createdAt: '2024-01-15',
  },
  {
    id: 2,
    name: 'Michi',
    especie: 'gato',
    raza: 'Siames',
    edad: 3,
    peso: 5,
    category: 'gato',
    price: 5,
    rating: 4.8,
    isAvailable: true,
    createdAt: '2024-02-20',
  },
  {
    id: 3,
    name: 'Rocky',
    especie: 'perro',
    raza: 'Bulldog',
    edad: 6,
    peso: 25,
    category: 'perro',
    price: 25,
    rating: 4.2,
    isAvailable: false,
    createdAt: '2024-01-10',
  },
  {
    id: 4,
    name: 'Luna',
    especie: 'gato',
    raza: 'Persa',
    edad: 2,
    peso: 4,
    category: 'gato',
    price: 4,
    rating: 4.9,
    isAvailable: true,
    createdAt: '2024-03-05',
  },
  {
    id: 5,
    name: 'Piolín',
    especie: 'ave',
    raza: 'Canario',
    edad: 1,
    peso: 1,
    category: 'ave',
    price: 1,
    rating: 4.0,
    isAvailable: true,
    createdAt: '2024-02-15',
  },
  {
    id: 6,
    name: 'Max',
    especie: 'perro',
    raza: 'Pastor Alemán',
    edad: 4,
    peso: 30,
    category: 'perro',
    price: 30,
    rating: 4.6,
    isAvailable: false,
    createdAt: '2024-01-25',
  },
  {
    id: 7,
    name: 'Nala',
    especie: 'gato',
    raza: 'Bengalí',
    edad: 2,
    peso: 6,
    category: 'gato',
    price: 6,
    rating: 3.9,
    isAvailable: true,
    createdAt: '2024-03-10',
  },
  {
    id: 8,
    name: 'Kiko',
    especie: 'ave',
    raza: 'Loro',
    edad: 7,
    peso: 2,
    category: 'ave',
    price: 2,
    rating: 4.7,
    isAvailable: true,
    createdAt: '2024-02-28',
  },
];

// Categorías para filtros
export const categories = [
  { value: 'all', label: '🐾 Todas las mascotas' },
  { value: 'perro', label: '🐶 Perros' },
  { value: 'gato', label: '🐱 Gatos' },
  { value: 'ave', label: '🐦 Aves' },
];

// Opciones de ordenamiento
export const sortOptions = [
  { value: 'name-asc', label: 'Nombre (A-Z)' },
  { value: 'name-desc', label: 'Nombre (Z-A)' },
  { value: 'price-asc', label: 'Peso (menor a mayor)' },
  { value: 'price-desc', label: 'Peso (mayor a menor)' },
  { value: 'rating', label: 'Mejor estado de salud' },
];

