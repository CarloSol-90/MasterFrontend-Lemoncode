import { createRouter, createWebHashHistory } from 'vue-router'
import WeeklyPlan from '@/views/WeeklyPlan.vue'
import FavoritesView from '@/views/FavoritesView.vue'
export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: WeeklyPlan },
    { path: '/favoritos', component: FavoritesView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
