<script setup lang="ts">
import { useMeals } from '@/stores/meals'
import { Heart, Plus } from '@lucide/vue'
const store = useMeals()
</script>
<template>
  <div class="hero">
    <h1>Platos favoritos</h1>
    <p>Vuelve a preparar los platos que más te gustan.</p>
  </div>
  <div v-if="!store.favorites.length">
    <p>Pulsa el corazón de un plato en el plan semanal para guardarlo aquí.</p>
    <RouterLink to="/">Ir al plan semanal</RouterLink>
  </div>
  <div class="grid">
    <article v-for="dish in store.favorites" :key="dish.name">
      <h3>
        {{ dish.name
        }}<button title="Quitar de favoritos" aria-pressed="true" @click="store.toggle(dish)">
          <Heart />
        </button>
      </h3>
      <RouterLink class="add" :to="{ path: '/', query: { plato: dish.name } }"
        ><Plus />Añadir al plan</RouterLink
      >
    </article>
  </div>
</template>
