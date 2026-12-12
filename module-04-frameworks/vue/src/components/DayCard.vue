<script setup lang="ts">
import { Heart, Plus, Pencil, Trash2 } from '@lucide/vue'
import { useMeals, type Meal } from '@/stores/meals'
defineProps<{ day: string; meals: Meal[]; filtered: boolean }>()
defineEmits<{ edit: [meal: Meal]; add: []; remove: [id: number] }>()
const store = useMeals()
</script>
<template>
  <article>
    <h3>
      {{ day }}<small>{{ meals.length }}</small>
    </h3>
    <p v-if="filtered && !meals.length">Sin coincidencias</p>
    <section v-for="meal in meals" :key="meal.id">
      <small>{{ meal.category }}</small><b>{{ meal.name }}</b>
      <div class="row">
        <button
          :aria-pressed="store.isFavorite(meal.name)"
          title="Favorito"
          @click="store.toggle(meal)"
        >
          <Heart />
        </button>
        <button title="Editar" @click="$emit('edit', meal)"><Pencil /></button>
        <button title="Eliminar" @click="$emit('remove', meal.id)"><Trash2 />Eliminar</button>
      </div>
    </section>
    <button class="add" @click="$emit('add')"><Plus />Añadir plato</button>
  </article>
</template>
