<p align="center">
  <img src="public/images/banner.png" alt="Banner pixel art de Christmas Bucket List: calendario de diciembre, sobre, carta coleccionable y pueblito nevado" width="100%">
</p>

<h1 align="center">🎄 Christmas Bucket List</h1>

<p align="center"><em>Un diario navideño hecho a mano, con un pueblito pixelado dentro.</em></p>

Aplicación web para planear tu diciembre, descubrir una actividad sorpresa cada día y guardar los recuerdos de cada Navidad. No tiene cuentas ni backend: todo queda en tu navegador.

## ✨ Qué puedes hacer

| Sección | Qué encuentras |
|---|---|
| 🏠 **Inicio** | Portada del año, saludo, fecha, frase del día, progreso y el sobre sorpresa |
| 📝 **Mi lista** | Crear, editar, completar, deshacer y eliminar actividades (nombre y descripción) |
| 🗓️ **Calendario** | Diciembre con los días por llegar, hoy, sin abrir, descubiertos y completados |
| 💌 **Colección** | Álbum de las cartas descubiertas, con su fecha y estado |
| 📔 **Mis Navidades** | Un diario por año, con resumen, calendario, cartas e historial |

En celular, «Mis Navidades» aparece en el menú como **Diarios**.

## 🎁 Cómo funciona la sorpresa

- Del **1 al 31 de diciembre** puedes abrir un sobre al día.
- La actividad se elige al azar entre las pendientes, dando prioridad a las que no han salido.
- La carta se mantiene todo el día y conserva el texto que tenía al descubrirla.
- Un día que no abres el sobre queda sin carta.
- **Descubrir no es completar:** marcas la actividad como hecha cuando la vivas, y aparece un sello y un mensaje de celebración.
- Al eliminar una actividad, se confirma primero. Sus cartas y sellos se conservan.

## 🎀 Identidad visual: Cozy 8-bit + Scrapbook

- **Colores:** rojo cereza, verde pino, crema, marfil, dorado y kraft.
- **Lettering** (incluido en el proyecto, con sus licencias): *Sniglet* para títulos, *Gochi Hand* para frases, *Pixelify Sans* para etiquetas y *Nunito* para leer.
- **Scrapbook:** cuadros, hojas recortadas, cinta adhesiva, renglones, anillas y sellos.
- **8-bit:** dibujos propios en SVG y un pueblito que enciende una ventana por cada carta descubierta.
- **Comodidad:** diseño adaptable, áreas seguras, foco visible y movimiento reducido. En celulares pequeños, Inicio tiene scroll.

## 🧵 Tecnologías

- React 18 y TypeScript en modo estricto
- Vite 6
- Tailwind CSS 4 y CSS propio
- React Router 6 (hash router)
- Lucide React para los iconos de acción
- `localStorage` para guardar los datos

## 🕯️ Cómo empezar

Necesitas **Node.js 20 o superior** y npm. En la carpeta donde está `package.json`:

```bash
npm install
npm run dev
```

Abre la dirección que muestra la terminal (normalmente `http://localhost:5173`).

| Comando | Qué hace |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Revisa los tipos y compila en `dist/` |
| `npm run preview` | Sirve localmente la versión compilada |

## 🗂️ Estructura

```text
.
├── public/images/banner.png
├── src/
│   ├── assets/
│   │   ├── fonts/            # tipografías y licencias
│   │   └── styles/index.css  # identidad visual
│   ├── components/
│   │   ├── common/           # carta, calendario y álbum
│   │   ├── layout/           # menú y marco de página
│   │   └── ui/               # piezas compartidas y pixel art
│   ├── constants/            # rutas, clave de datos y frases
│   ├── hooks/                # temporada, cambio de día y ajuste de altura
│   ├── models/               # tipos del dominio
│   ├── routes/
│   ├── services/             # reglas de negocio y almacenamiento
│   ├── utils/                # fechas
│   ├── views/                # bucket-list, calendar, collection,
│   │                         # daily-activity, home y stories
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## ❄️ Tus recuerdos

Los datos se guardan en `localStorage` con la clave `christmas-bucket-list`, separados por temporada:

- Cada año tiene su lista, calendario, cartas y resumen. Del 1 al 6 de enero todavía cuenta para la Navidad anterior.
- Las temporadas anteriores son de solo lectura.
- Si los datos no se pueden leer, la app avisa y no los sobrescribe.
- En **Mis Navidades** puedes **exportar un respaldo** (archivo `.json`) e **importarlo** después, también en otro dispositivo. Importar reemplaza los datos actuales, previa confirmación.

> Los recuerdos viven en un solo navegador y dispositivo. Si borras los datos del sitio, se pierden.

<p align="center">♥ Hecho para las tardes lentas de diciembre ♥</p>
