# Comandos NPM del Proyecto

Recopilacion de comandos de NPM utiles para facilitar el desarrollo y mantenimiento del proyecto.

## Desarrollo

Comandos para levantar el entorno de desarrollo.

### `npm run start:dev`

Ejecuta los servidores de backend y frontend simultáneamente en modo de desarrollo.

```
npm run start:dev
```

### `npm run dev:backend`

Inicia el servidor del backend en modo de desarrollo.

```
npm run dev:backend
```

## Ejecución (Producción)

Comandos para iniciar las aplicaciones en un modo más estable, similar a producción.

### `npm run start:backend`

Inicia el servidor del backend.

```
npm run start:backend
```

### `npm run start:frontend`

Inicia el servidor de desarrollo del frontend.

```
npm run start:frontend
```

## Calidad de Código

Comandos para mantener consistencia y calidad de código.

### `npm run lint`

Busca de errores de sintaxis y style según las reglas de ESLint.

```
npm run lint
```

### `npm run format`

Formatea automáticamente todo el código del proyecto utilizando Prettier.

```
npm run format
```

## Pruebas (Testing)

Comandos para ejecutar la suite de tests del proyecto.

### `npm test`

Ejecuta todos los tests una sola vez.

```
npm test
```

### `npm run test:watch`

Ejecuta los tests en "modo observador" (watch mode). Los tests se volverán a ejecutar automáticamente cada vez que se guarde un cambio en un archivo.

```
npm run test:watch
```

### `npm test -- --coverage`

Ejecuta los tests y genera un reporte de cobertura (coverage), que indica qué porcentaje del código está cubierto por las pruebas.

```
npm test -- --coverage
```
