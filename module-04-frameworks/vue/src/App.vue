<script setup lang="ts">
import { CalendarDays, Heart, Utensils } from '@lucide/vue'
</script>
<template>
  <header>
    <div class="wrap">
      <strong><Utensils /> A la mesa</strong>
      <nav>
        <RouterLink to="/"><CalendarDays />Plan semanal</RouterLink
        ><RouterLink to="/favoritos"><Heart />Platos favoritos</RouterLink>
      </nav>
    </div>
  </header>
  <main class="wrap"><RouterView /></main>
</template>
