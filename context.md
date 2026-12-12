# Contexto del proyecto — Clon de UI de Airbnb

Clon **solo de interfaz** de Airbnb construido con Next.js 16 (App Router), TypeScript y
Tailwind CSS. No hay backend ni autenticación: los datos son mock locales y las cargas se
simulan con `setTimeout` dentro de `useEffect`.

## Usuario y objetivo

El usuario es un viajero que entra desde el móvil con una idea aproximada de su destino
(p. ej. "Mijas", "Sierra Nevada"). Quiere **descubrir alojamientos rápido**, comparar precio
por noche y valoración, y decidir si entra al detalle y reserva. No quiere registrarse ni
rellenar formularios largos: busca, filtra, ordena y reserva en pocos toques. La interfaz
prioriza la foto, el precio y la valoración, y mantiene siempre visible la navegación
(pestañas inferiores en móvil, navbar superior en escritorio).

## Referencias visuales (viewport 375px)

| Archivo                    | Qué muestra                                                              | Uso en el proyecto                                         |
| -------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------- |
| `design/home-375.png`      | Landing de búsqueda de Airbnb: formulario de destino, fechas, huéspedes  | Píldora de búsqueda sticky, tipografía y radios             |
| `design/catalog-375.png`   | Feed de la app con secciones, tarjetas, badge de recomendación y tab bar | Anatomía de la tarjeta, chips, tab bar                     |
| `design/room-375.png`      | Detalle de habitación: galería, cabecera, valoración, barra de reserva   | Galería, `RoomHeader`, `RatingSummary`, `BookingCard`      |

`catalog-375.png` es el feed de la app, no la página de resultados con mapa. El header de
resultados, el control de orden y el mapa siguen el patrón de `airbnb.es/s/<destino>/homes`
que pide el brief; las capturas se usan para tipografía, tarjeta y ritmo vertical.

## Rutas y qué muestra cada una

### `/` — Inicio

Navbar sticky (logo, buscador controlado, menú de usuario), fila horizontal de categorías,
cabecera de sección con enlace al catálogo y cuadrícula 1 → 2 → 3 → 4 columnas de tarjetas.
La búsqueda filtra por título y ubicación en cada pulsación; la categoría activa filtra por
tipo. Mientras carga (1 s) se muestran tarjetas esqueleto. En móvil aparece la tab bar inferior.

| Componente         | Props                                          | Layout                                                        |
| ------------------ | ---------------------------------------------- | ------------------------------------------------------------- |
| `Navbar`           | `children?: ReactNode`                         | `header` sticky, fila `h-16`: `Logo` · slot · `UserMenu`       |
| `Logo`             | —                                              | Icono + wordmark, enlace a `/`                                 |
| `SearchBar`        | `value`, `onChange(value)`                     | Píldora con lupa, input y botón de limpiar                     |
| `UserMenu`         | —                                              | Botón píldora: hamburguesa + avatar                            |
| `CategoryFilters`  | `active`, `onChange(id)`                       | `nav` con scroll horizontal, chips `aria-pressed`              |
| `SectionHeader`    | `title`, `subtitle?`, `action?`                | `h2` + subtítulo, acción circular a la derecha                 |
| `ListingGrid`      | `listings: Listing[]`, `columns?: 3 \| 4`       | Grid 1/2/3/4 columnas (Catálogo usa 3)                          |
| `ListingCard`      | `listing: Listing`                             | Foto 4:3 + badge + corazón; título, valoración, ubicación, precio |
| `ListingGridSkeleton` | `columns?`                                            | Esqueletos con `role="status"`                                  |
| `CardSkeleton`     | —                                              | Bloque `animate-pulse` con foto y 3 líneas                     |
| `EmptyState`       | `title`, `description`, `action?`              | Mensaje centrado cuando no hay resultados                      |
| `BottomTabBar`     | —                                              | `fixed` inferior, `md:hidden`, activo vía `usePathname`        |

### `/catalog` — Catálogo

Navbar con resumen de la búsqueda, cabecera de resultados (nº de alojamientos + orden por
precio ascendente/descendente), cuadrícula reutilizando `ListingCard` y área de mapa a la
derecha en escritorio (`lg`, sticky) o debajo de las tarjetas en móvil. Misma carga simulada.

| Componente       | Props                                              | Layout                                            |
| ---------------- | -------------------------------------------------- | ------------------------------------------------- |
| `Navbar`         | `children`                                         | Igual que en Home                                 |
| `SearchSummary`  | `location`, `dates`                                | Píldora enlace a `/` con resumen de búsqueda      |
| `ResultsHeader`  | `count`, `isLoading`, `sortOrder`, `onSortChange`  | `h1` + contador; `SortControl` a la derecha       |
| `SortControl`    | `value`, `onChange`                                | `label` + `select` nativo (Ascendente/Descendente) |
| `ListingGrid`    | `listings`                                         | Reutilizado de Home                               |
| `MapPlaceholder` | —                                                  | `aside` gris con pines decorativos y texto "Mapa" |

### `/rooms/[id]` — Detalle

Página server que resuelve `params` (en Next 16 es una `Promise`) dentro de un `<Suspense>`
(obligatorio con Cache Components, que viene activado en el scaffold) y delega en
`RoomDetail` (cliente), con `RoomDetailSkeleton` como fallback. Este carga la habitación por
`id` (0,9 s) y luego muestra: galería con índice y botones anterior/siguiente, cabecera,
resumen de valoración, anfitrión, servicios y tarjeta de reserva.

| Componente           | Props                                                     | Layout                                                  |
| -------------------- | --------------------------------------------------------- | ------------------------------------------------------- |
| `RoomDetail`         | `roomId: string`                                          | Orquesta carga, esqueleto y secciones                    |
| `RoomGallery`        | `photos: PhotoTone[]`, `title`                             | Full-bleed; barra de acciones y paginador `n/total`       |
| `GalleryActions`     | `title`, `isSaved`, `onToggleSave`                         | Volver a `/catalog`, compartir y favorito sobre la foto  |
| `RoomHeader`         | `room: Room`                                              | Título, subtipo + ubicación, fila de specs              |
| `RatingSummary`      | `rating`, `reviewCount`, `isGuestFavorite`                | 3 columnas con separadores                              |
| `StarRating`         | `value`, `className?`                                     | 5 estrellas rellenas según la nota                      |
| `HostRow`            | `host: Host`                                              | Avatar con iniciales, nombre, años, superanfitrión      |
| `AmenitiesGrid`      | `amenities: Amenity[]`                                    | `ul` 1/2 columnas, icono + etiqueta                     |
| `BookingCard`        | `room: Room`                                              | Precio/noche, `GuestStepper`, CTA "Reservar"            |
| `GuestStepper`       | `value`, `min`, `max`, `onChange`                         | Fila etiqueta + botones −/+ con límites                 |
| `RoomDetailSkeleton` | —                                                         | Esqueleto de galería + líneas de texto                  |
| `RoomNotFound`       | —                                                         | Mensaje + enlace al catálogo                            |

## Modelo de datos (`types/index.ts`)

- `CategoryId`: `todas | playa | mansiones | tendencias | cabanas | piscinas | vistas`.
- `Listing`: `id`, `title`, `location`, `category`, `pricePerNight`, `rating`,
  `reviewCount`, `photoTone`, `isGuestFavorite`.
- `Room extends Listing`: `roomType`, `summary`, `maxGuests`, `minGuests`, `bedrooms`,
  `beds`, `baths`, `gallery`, `amenities`, `host`.
- `Host`: `name`, `initials`, `yearsHosting`, `isSuperhost`.
- `Amenity`: `id`, `label`, `icon`.
- `SortOrder`: `asc | desc`. `PhotoTone`: claves de gradientes. `IconProps`: `className`.

## Decisiones técnicas

- **Tailwind como único sistema de estilos.** Tokens en `app/globals.css` (`@theme`):
  `brand`, `brand-strong`, `ink`, `muted`, `line`, `surface`. Cero `style={{}}` en línea;
  los degradados y medidas usan clases utilitarias o valores arbitrarios de Tailwind.
- **Fotos placeholder** con `PhotoPlaceholder`: mapa estático `PhotoTone → clases` de
  degradado (Tailwind no detecta clases concatenadas dinámicamente).
- **Carga simulada** centralizada en `hooks/useListings.ts` (1 s) y `hooks/useRoom.ts`
  (0,9 s): estado inicial vacío + `isLoading`, `setTimeout` con limpieza.
- **`useState` en cinco casos**: búsqueda, categoría activa, orden de precio, índice de
  galería y contador de huéspedes (además de favorito local en la tarjeta).
- **Next 16**: `params` es `Promise` en `app/rooms/[id]/page.tsx`; toda navegación interna
  usa `next/link`; componentes funcionales `const`, uno por archivo, ≤ ~80 líneas.
- **Accesibilidad**: `aria-label` en botones de icono, `aria-pressed` en chips y favoritos,
  `aria-live` en el contador de huéspedes, `role="status"` en cargas, foco visible nativo.

## Estructura

```
app/            layout, globals.css, page (Home), catalog/, rooms/[id]/
components/     un componente por archivo (+ icons/ para SVG compartidos)
hooks/          useListings, useRoom
lib/            data (mock), categories, filter, format
types/          interfaces y tipos compartidos
design/         capturas de referencia a 375px
```

## Checklist del brief

- [x] `context.md` con vistas, componentes y usuario.
- [x] Next.js 16 + TypeScript + Tailwind + App Router (`/app` en raíz, sin `src/`).
- [x] Rutas `/`, `/catalog`, `/rooms/[id]` navegables con `<Link>`.
- [x] Mobile-first verificado a 375px.
- [x] `ListingCard` reutilizada en Home y Catálogo.
- [x] `useState` para búsqueda, categoría, orden, galería y huéspedes.
- [x] `useEffect` con carga simulada visible en Home, Catálogo y Detalle.
- [x] Detalle con galería, cabecera, anfitrión, amenities y reserva.
- [x] Componentes en archivos individuales, funcionales (`const`), sin clases.
- [x] Tipos TypeScript para alojamiento, habitación, anfitrión y servicios.
- [x] Solo utilidades de Tailwind, sin librerías de componentes ni estilos inline.
- [ ] Retos opcionales (mapa real / selector de fechas): fuera de alcance por decisión.
