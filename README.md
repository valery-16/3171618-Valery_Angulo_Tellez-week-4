# Catálogo Interactivo - Veterinaria

## Descripción

Este proyecto consiste en el desarrollo de un catálogo interactivo adaptado al dominio de una veterinaria. La aplicación permite visualizar mascotas registradas junto con sus características principales, así como realizar búsquedas, aplicar filtros y ordenar los resultados de manera dinámica.

El objetivo es aplicar conceptos fundamentales de React utilizando TypeScript, manteniendo una estructura organizada y buenas prácticas de desarrollo.

---

## Objetivo del Proyecto

Implementar las siguientes funcionalidades:

* Renderizado condicional
* Manejo de listas con keys únicas
* Filtrado de datos
* Ordenamiento sin mutación
* Búsqueda en tiempo real

---

## Dominio: Veterinaria

### Entidad Principal: Mascota

Cada elemento del catálogo representa una mascota con la siguiente información:

* Nombre
* Especie (Perro, Gato, Ave)
* Raza
* Edad
* Peso
* Estado de salud (rating)
* Disponibilidad

---

## Funcionalidades

### Búsqueda

* Búsqueda en tiempo real
* No sensible a mayúsculas/minúsculas
* Búsqueda en múltiples campos (nombre, especie y raza)
* Opción para limpiar la búsqueda

---

### Filtros

* Filtro por especie
* Filtro por disponibilidad
* Botón para limpiar filtros

---

### Ordenamiento

* Nombre (ascendente y descendente)
* Peso (menor a mayor y mayor a menor)
* Estado de salud (rating)

---

### Renderizado de Lista

* Uso de `.map()` para renderizar elementos
* Uso de `id` como key única
* Componente separado para cada ítem (ItemCard)

---

### Renderizado Condicional

* Estado de carga
* Manejo de errores
* Estado vacío cuando no hay resultados
* Indicadores de disponibilidad

---

## Tecnologías Utilizadas

* React 18
* TypeScript
* Vite
* CSS

## Autor 

Valery Angulo Tellez

Proyecto desarrollado como parte de la Semana 04.
