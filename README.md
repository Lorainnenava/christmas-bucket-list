# Christmas Bucket List
`npm install` y `npm run dev` (Node 18+). Compilar: `npm run build`.

## Decisiones
- `models` reúne `models` e `interfaces`: separarlas duplicaba tipos.
- `services/season.ts` tiene las reglas de negocio puras; `storage.ts` es lo único que toca `localStorage`.
- Temporadas: un bloque por año; del 1 al 6 de enero cuenta para el año anterior.
- La sorpresa guarda una copia del texto para conservar el historial.
- Stickers con emoji y borde troquelado (varían según el sistema operativo).
