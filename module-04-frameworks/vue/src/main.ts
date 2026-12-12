import { createApp } from 'vue'
import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'
import './style.css'
import App from './App.vue'
import router from './router'
createApp(App).use(createPinia().use(persist)).use(router).mount('#app')
