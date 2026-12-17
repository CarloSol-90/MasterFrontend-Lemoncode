# A la mesa · Laboratorio 4.3 de Vue

Planificador semanal creado con create-vue, Vue 3, TypeScript y CSS propio.

## Inicio

Desde la raíz del repositorio, con Node 24.12 o posterior de la serie 24, ejecuta

```sh
cd module-04-frameworks/vue
npm ci
npm run dev
```

Abre la dirección que muestra Vite. Añade un plato indicando el día y la categoría. El lápiz permite editarlo y el corazón guarda una copia en favoritos. Desde esa vista puedes reutilizarlo eligiendo otro día.

La búsqueda y el filtro de categoría afectan a la vista impresa. El contador y la acción de limpiar abarcan toda la semana. Limpiar conserva los favoritos.

## Organización

- Vue Router conecta el plan semanal y los favoritos mediante rutas hash.
- Pinia centraliza los platos y favoritos en `src/stores/meals.ts`. El plugin pinia-plugin-persistedstate los guarda en localStorage del navegador para el mismo origen.
- MealForm gestiona el borrador y DayCard presenta los platos de un día ordenados por categoría.

## Comprobaciones

- `npm run build` valida TypeScript y genera la versión de producción en dist.
- `npm run test:e2e` ejecuta Playwright con Google Chrome instalado y el puerto 5187 libre. Recorre el flujo de planificación con anchos de 390 y 1280 píxeles.
