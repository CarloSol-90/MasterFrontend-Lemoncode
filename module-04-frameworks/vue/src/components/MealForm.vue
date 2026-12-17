<script setup lang="ts">
import { watch, ref, nextTick } from 'vue'
import { Plus, Check } from '@lucide/vue'
import { days, categories, useMeals, type Meal } from '@/stores/meals'
const store = useMeals()
const input = ref<HTMLInputElement>()
const draft = ref<{
  name?: string
  id?: number
  day: Meal['day'] | ''
  category: Meal['category'] | ''
}>({ day: '', category: '' })
function start(initial: Partial<Meal> = {}) {
  draft.value = { day: '', category: '', ...initial }
  nextTick(() => input.value?.focus())
}
watch(
  () => store.meals,
  (meals) => {
    if (draft.value.id && !meals.some((m) => m.id === draft.value.id))
      draft.value = { day: '', category: '' }
  },
)
defineExpose({ start })
function submit() {
  const { id = 0, name, day, category } = draft.value
  if (!name?.trim() || !day || !category) return
  store.save({ id, name: name.trim(), day, category })
  start()
}
</script>
<template>
  <form @submit.prevent="submit">
    <label
      >Nombre del plato<input
        ref="input"
        v-model="draft.name"
        placeholder="Ej. Risotto de setas"
        maxlength="80"
        required
        pattern=".*\S.*"
    /></label>
    <label
      >Día de la semana<select v-model="draft.day" required>
        <option disabled value="">Elige un día</option>
        <option v-for="d in days" :key="d">{{ d }}</option>
      </select></label
    >
    <label
      >Categoría<select v-model="draft.category" required>
        <option disabled value="">Elige una categoría</option>
        <option v-for="c in categories" :key="c">{{ c }}</option>
      </select></label
    >
    <button class="primary">
      <Check v-if="draft.id" /><Plus v-else />{{ draft.id ? 'Guardar' : 'Agregar' }}
    </button>
    <button v-if="draft.id" type="button" @click="start()">Cancelar</button>
  </form>
</template>
