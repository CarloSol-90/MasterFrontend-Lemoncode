import { createRoot } from 'react-dom/client'
import logo from './logo.svg'
import './styles.scss'

const root = document.getElementById('app')
if (!root) throw new Error('Falta el elemento #app')

createRoot(root).render(
  <main className="greeting">
    <img src={logo} alt="Logotipo del laboratorio" width="96" height="96" />
    <h1>hola mundo</h1>
  </main>,
)

console.log(APP_MESSAGE)
