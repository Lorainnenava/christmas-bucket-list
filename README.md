<p align="center">
  <img src="public/images/banner.png" alt="Christmas Bucket List: banner vintage con encaje, árbol de Navidad, regalos, campanas y un muñeco de jengibre" width="100%">
</p>

<h1 align="center">🎄 Christmas Bucket List</h1>

<p align="center"><em>Anota las pequeñas cosas que hacen tuyo a diciembre y deja que un sobre elija una para hoy.</em></p>

## 💌 Acerca del proyecto

Christmas Bucket List es una pequeña aplicación web para vivir la temporada sin afán. Guardas tus actividades navideñas en una hoja de agenda, abres un sobre sorpresa al día y recuerdas lo que hiciste cada año. Todo queda en tu navegador: no hay cuentas ni backend.

La interfaz está en **español**, con fechas en formato `es-CO`.

## ✨ Funcionalidades

**Inicio**
- Mensaje de bienvenida con la fecha de hoy y el progreso en un texto discreto.
- **Sorpresa diaria:** al tocar el sobre se revela una carta coleccionable con una actividad pendiente.
- Una vez abierta, la carta permanece todo el día sin repetir la animación.
- Puedes marcar la sorpresa como hecha desde la carta.

**Mi lista**
- Todas las actividades en una sola hoja, cada una con nombre y descripción.
- Creación y edición mediante un modal.
- Marcar actividades como hechas o deshacerlo.
- Confirmación personalizada antes de eliminar.

**Seguimiento**
- Actividades completadas, pendientes y totales, con barra de progreso.
- Historial por fecha de sorpresas y actividades realizadas.
- Selector de temporada para volver a Navidades anteriores.

## 🎀 Diseño y experiencia

La idea es que se sienta como papelería navideña hecha a mano y no como un panel administrativo.

- **Colores:** rojo cereza, verde pino y crema.
- **Texturas:** fondo de cuadros, encaje, papel envejecido y costuras, todo hecho con CSS.
- **Tipografías:** *Parisienne* para los títulos y *Fraunces* para leer, desde Google Fonts.
- **Detalles:** stickers de emoji troquelados (varían según el sistema operativo), solapa que se abre y carta que gira al aparecer.
- **Comodidad:** diseño responsive, foco visible con teclado y soporte para movimiento reducido. En Inicio, la sorpresa se reduce en pantallas bajas; en celulares muy pequeños o acostados puede haber scroll.

## 🧵 Tecnologías

| Área | Herramientas |
|---|---|
| Interfaz | React 18, TypeScript (modo estricto) |
| Navegación | React Router 6 (hash router) |
| Estilos | Tailwind CSS 4 y CSS propio |
| Iconos | Lucide React |
| Compilación | Vite 6 |
| Almacenamiento | `localStorage` del navegador |

## 🗂️ Estructura del proyecto

```text
.
├── public/images/banner.png
├── src/
│   ├── assets/styles/index.css    # tema, texturas, sobre y carta
│   ├── components/
│   │   ├── layout/Layout.tsx      # menú y marco de la página
│   │   └── ui/index.tsx           # Paper, Sticker, Title, Progress, StorageError
│   ├── constants/index.ts         # clave de almacenamiento, rutas, stickers
│   ├── hooks/
│   │   ├── useFitHeight.ts        # ajusta la sorpresa al alto de la pantalla
│   │   ├── useSeason.ts           # lee y actualiza la temporada actual
│   │   └── useToday.ts            # detecta el cambio de día
│   ├── models/index.ts            # tipos del dominio
│   ├── routes/index.tsx
│   ├── services/
│   │   ├── season.ts              # reglas de negocio (funciones puras)
│   │   └── storage.ts             # lo único que usa localStorage
│   ├── utils/date.ts              # fechas locales y año de la temporada
│   ├── views/
│   │   ├── bucket-list/
│   │   ├── daily-activity/        # sorpresa, se muestra en Inicio
│   │   ├── home/
│   │   └── tracker/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

Los tipos del dominio están en una sola carpeta `models`, porque separar `interfaces` los habría duplicado.

## 🕯️ Cómo empezar

Necesitas **Node.js 20 o superior** y npm. Desde la carpeta donde está `package.json`:

```bash
npm install
npm run dev
```

Luego abre la dirección que muestra la terminal (normalmente `http://localhost:5173`).

## 🔔 Scripts disponibles

| Comando | Qué hace |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Revisa los tipos y compila para producción en `dist/` |
| `npm run preview` | Sirve localmente la versión compilada |

## ❄️ Persistencia de datos

Los datos se guardan en `localStorage` con la clave `christmas-bucket-list`, agrupados por temporada:

```text
{
  version: 1,
  seasons: {
    "2026": {
      activities: [{ id, name, description, completedOn }],
      draws: { "2026-12-16": { activityId, name, description } }
    }
  }
}
```

- **Las temporadas no se mezclan.** Cada año tiene su lista e historial. Del 1 al 6 de enero todavía cuenta para la Navidad anterior.
- **Una sorpresa por día.** Se elige al azar entre las pendientes cuando abres el sobre y se guarda con esa fecha.
- **El historial conserva la memoria.** La sorpresa guarda una copia del texto, así que sigue en el historial aunque edites o elimines la actividad. Eliminar una actividad sí borra su registro de realizada y cambia los totales.
- **Cuidado con datos dañados.** Si no se pueden leer, la aplicación avisa y no los sobrescribe.

Los datos pertenecen a un navegador en un dispositivo. Si borras los datos del sitio, se pierden.

<p align="center">♥ Hecho para las tardes lentas de diciembre ♥</p>
