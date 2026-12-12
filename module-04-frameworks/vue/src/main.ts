import { createApp } from 'vue'
import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'
import '@fontsource-variable/manrope'
import '@fontsource/fraunces/600.css'
import './style.css'
import App from './App.vue'
import router from './router'
createApp(App).use(createPinia().use(persist)).use(router).mount('#app')
