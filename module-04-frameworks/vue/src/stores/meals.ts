import { defineStore } from 'pinia'
export const days = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
  'Domingo',
] as const
export const categories = ['Desayuno', 'Comida', 'Cena'] as const
export type Dish = { name: string; category: (typeof categories)[number] }
export type Meal = Dish & { day: (typeof days)[number]; id: number }
export const useMeals = defineStore('weekly-menu', {
  state: () => ({ meals: [] as Meal[], favorites: [] as Dish[], nextId: 1 }),
  getters: {
    isFavorite: (state) => (name: string) =>
      state.favorites.some((f) => f.name.toLowerCase() === name.toLowerCase()),
  },
  actions: {
    save(meal: Meal) {
      const index = this.meals.findIndex((m) => m.id === meal.id)
      if (index < 0) this.meals.push({ ...meal, id: this.nextId++ })
      else this.meals[index] = meal
    },
    remove(id: number) {
      this.meals = this.meals.filter((m) => m.id !== id)
    },
    toggle({ name, category }: Dish) {
      if (this.isFavorite(name))
        this.favorites = this.favorites.filter((f) => f.name.toLowerCase() !== name.toLowerCase())
      else this.favorites.push({ name, category })
    },
  },
  persist: true,
})
