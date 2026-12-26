# MathCode — Foundation

Starter de plataforma educativa construido con React, TypeScript y Vite.

## Requisitos
- Node.js 20.19+ o 22.12+
- npm

## Ejecutar
```bash
npm install
npm run dev
```

## Compilar
```bash
npm run build
npm run preview
```

## Estructura
- `src/App.tsx`: página principal, navegación, filtros, búsqueda y cambio de tema.
- `src/data/routes.ts`: catálogo inicial de 16 rutas matemáticas.
- `src/styles.css`: sistema visual responsive y temas claro/oscuro.

## Alcance de esta primera versión
- Landing/index responsive.
- Catálogo con búsqueda y filtros.
- Selector de tema claro/oscuro.
- Secciones de metodología y referente universitario.
- Sin backend, autenticación ni persistencia de progreso todavía.

El catálogo es una taxonomía inicial de aprendizaje, no una transcripción oficial del plan de estudios del ITM. Antes de publicar una ruta como alineada al ITM, validar asignaturas, prerrequisitos y microcurrículos oficiales.
