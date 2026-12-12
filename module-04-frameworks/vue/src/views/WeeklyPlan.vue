<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Printer, Trash2, Search } from '@lucide/vue'
import { days, categories, useMeals } from '@/stores/meals'
import MealForm from '@/components/MealForm.vue'
import DayCard from '@/components/DayCard.vue'
const store = useMeals()
const form = ref<InstanceType<typeof MealForm>>()
const query = ref('')
const category = ref('')
const route = useRoute(),
  router = useRouter()
onMounted(() => {
  const favorite = store.favorites.find((f) => f.name === route.query.plato)
  if (favorite) {
    form.value?.start(favorite)
    router.replace('/')
  }
})
const visible = computed(() =>
  store.meals
    .filter(
      (m) =>
        (!category.value || category.value === m.category) &&
        m.name.toLowerCase().includes(query.value.trim().toLowerCase()),
    )
    .sort((a, b) => categories.indexOf(a.category) - categories.indexOf(b.category)),
)
function clear() {
  if (confirm('¿Eliminar todos los platos de la semana? Se conservarán tus favoritos.')) {
    store.meals = []
    form.value?.start()
  }
}
function printPlan() {
  window.print()
}
</script>
<template>
  <div class="hero">
    <h1>Plan semanal</h1>
    <p>Organiza tus comidas de lunes a domingo.</p>
  </div>
  <MealForm ref="form" />
  <div class="toolbar">
    <h2>
      Tu semana
      <small aria-live="polite"
        >{{ store.meals.length }} {{ store.meals.length === 1 ? 'plato' : 'platos' }}</small
      >
    </h2>
    <div class="search">
      <Search /><input
        type="search"
        aria-label="Buscar plato"
        placeholder="Buscar plato"
        v-model="query"
      />
    </div>
    <select aria-label="Filtrar por categoría" v-model="category">
      <option value="">Todas las categorías</option>
      <option v-for="c in categories" :key="c">{{ c }}</option>
    </select>
  </div>
  <div class="grid">
    <DayCard
      v-for="day in days"
      :key="day"
      :day="day"
      :filtered="!!(query || category)"
      :meals="visible.filter((m) => m.day === day)"
      @add="form?.start({ day })"
      @edit="form?.start($event)"
      @remove="store.remove"
    />
  </div>
  <footer>
    <button @click="printPlan"><Printer />Imprimir vista</button
    ><button :disabled="!store.meals.length" @click="clear"><Trash2 />Limpiar semana</button>
  </footer>
</template>
