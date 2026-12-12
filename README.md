# Clon de UI de Airbnb — Next.js 16

Clon de la interfaz de Airbnb (solo frontend) construido con **Next.js 16**, **TypeScript**,
**Tailwind CSS v4** y **App Router**. Sin librerías de componentes: solo utilidades de Tailwind
y componentes propios.

## Rutas

| Ruta           | Descripción                                                                 |
| -------------- | --------------------------------------------------------------------------- |
| `/`            | Inicio: buscador en vivo, filtros por categoría y cuadrícula de alojamientos |
| `/catalog`     | Resultados: contador, orden por precio y área de mapa (placeholder)         |
| `/rooms/[id]`  | Detalle: galería, cabecera, anfitrión, servicios y tarjeta de reserva       |

La especificación de componentes, el modelo de datos y las decisiones técnicas están en
[`context.md`](./context.md). Las capturas de referencia a 375px están en `design/`.

## Arranque

```bash
npm install
npm run dev     # http://localhost:3000
```

Otros scripts: `npm run build`, `npm run start`, `npm run lint`.

## Estructura

```
app/         rutas y layout (App Router)
components/  componentes de UI, uno por archivo
hooks/       carga simulada de datos (useListings, useRoom)
lib/         datos mock, categorías, filtros y formateadores
types/       interfaces TypeScript
design/      capturas de referencia
```

## Datos

No hay backend: `lib/data.ts` expone 8 habitaciones mock y la carga se simula con
`setTimeout` dentro de `useEffect`. Las fotos son degradados de Tailwind, sin assets externos.
