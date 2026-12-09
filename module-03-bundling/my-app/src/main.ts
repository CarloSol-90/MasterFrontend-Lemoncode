import styles from './title.module.css'

const title = document.createElement('h1')
title.textContent = 'hola mundo'
title.className = styles.title
document.querySelector('#app')?.append(title)

console.log(import.meta.env.VITE_APP_MESSAGE)
