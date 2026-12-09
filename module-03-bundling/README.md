# Módulo 3 · Bundling

Los dos proyectos son independientes. Ejecuta los comandos desde la carpeta de cada uno (Node.js 24 recomendado).

## Webpack (`webpack/`)

```sh
npm ci
npm start
npm run build
npm run analyze
```

Webpack sirve un saludo de React y TypeScript con estilos Sass y un logo importado como recurso. Abre la consola del navegador para ver el valor que `DefinePlugin` inserta según el modo de compilación. Para probar el valor de producción sirve el contenido de `dist/` por HTTP. El comando de análisis genera `dist/report.html` con los tamaños de las librerías y del código del proyecto.

## Vite (`my-app/`)

```sh
npm ci
npm start
npm run typecheck
npm run build
npm run preview
```

El saludo se crea con la API del DOM y usa un CSS Module. Compara el mensaje de la consola del navegador al abrir el servidor de desarrollo y la vista previa de producción. Los mensajes están en `.env.development` y `.env.production`.

`npm run typecheck` comprueba los tipos y `npm run build` hace la misma comprobación antes de empaquetar. Vite muestra el tamaño de los archivos en la terminal y genera `dist/index.js.gz` y `dist/index.js.br`.

En PowerShell, si la política de ejecución bloquea `npm.ps1`, usa `npm.cmd` en los mismos comandos.
