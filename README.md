# Fábrica de Bocadillos Mundo Raro — Catálogo Independiente + Galería Interactiva (Astro + Tailwind v4)

Sitio web comercial y portal de proveedores con diseño claro artesanal.
- **Página principal (`/`)**: Presentación de fábrica, resumen de líneas de producto, portal mayorista B2B, envíos nacionales y ubicación.
- **Página de catálogo (`/catalogo`)**: Catálogo completo con buscador, filtros por línea y **galería interactiva en cada producto** (al acercar el cursor o tocar, puedes pasar las distintas fotos del producto con flechas, puntos o deslizando).

## Comandos rápidos

```bash
npm install
npm run dev
npm run build
```

## Cómo agregar tus fotos reales
1. Coloca tus fotos en `public/images/` (por ejemplo `fondo.jpg`, `bijao-1.jpg`, `bijao-2.jpg`, etc.).
2. Edita las rutas en `src/data/catalogo.ts` dentro del arreglo `images: [...]` de cada producto.
