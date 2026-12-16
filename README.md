<p align="center">
  <img src="public/images/banner.png" alt="Christmas Bucket List: a vintage banner with lace, a Christmas tree, gifts, bells and a gingerbread man" width="100%">
</p>

<h1 align="center">🎄 Christmas Bucket List</h1>

<p align="center"><em>Write down the little things that make December yours, then let an envelope pick one for today.</em></p>

## 💌 About

Christmas Bucket List is a small web app for planning the season slowly. You keep your Christmas activities on an agenda-style page, open one surprise envelope a day, and look back on what you did each year. Everything stays in your browser: there is no account and no backend.

The app’s interface is in **Spanish**, with dates formatted for `es-CO`.

## ✨ Features

**Home**
- A welcome message with today’s date and a discreet progress note.
- The **daily surprise**: tap the envelope to reveal a collectible card with one of your pending activities.
- Once opened, the same card stays for the whole day, without replaying the animation.
- Mark the surprise as done straight from the card.

**Mi lista (My list)**
- All activities on a single paper sheet, each with a name and a description.
- Add and edit through a modal.
- Mark activities as done, or undo it.
- A custom confirmation dialog before deleting.

**Seguimiento (Tracker)**
- Completed, pending and total counts, plus a progress bar.
- A history by date of surprises and completed activities.
- A season selector to revisit previous Christmases.

## 🎀 Design & Experience

The app is meant to feel like handmade Christmas stationery rather than a dashboard.

- **Colours:** cherry red, pine green and cream.
- **Textures:** a picnic-check background, lace edges, aged paper and stitched borders, all drawn with CSS.
- **Type:** *Parisienne* for titles and *Fraunces* for reading, loaded from Google Fonts.
- **Details:** die-cut emoji stickers (they look slightly different on each operating system), an opening flap and a card that turns into view.
- **Comfort:** responsive layout, visible keyboard focus and support for reduced motion. On Home, the surprise scales down to fit shorter screens; very small or landscape phones may still scroll.

## 🧵 Tech Stack

| Area | Tools |
|---|---|
| UI | React 18, TypeScript (strict mode) |
| Routing | React Router 6 (hash router) |
| Styling | Tailwind CSS 4 and custom CSS |
| Icons | Lucide React |
| Build | Vite 6 |
| Storage | Browser `localStorage` |

## 🗂️ Project Structure

```text
.
├── public/images/banner.png
├── src/
│   ├── assets/styles/index.css    # theme, textures, envelope and card
│   ├── components/
│   │   ├── layout/Layout.tsx      # navigation and page frame
│   │   └── ui/index.tsx           # Paper, Sticker, Title, Progress, StorageError
│   ├── constants/index.ts         # storage key, routes, stickers
│   ├── hooks/
│   │   ├── useFitHeight.ts        # scales the surprise to the screen height
│   │   ├── useSeason.ts           # reads and updates the current season
│   │   └── useToday.ts            # notices when the day changes
│   ├── models/index.ts            # domain types
│   ├── routes/index.tsx
│   ├── services/
│   │   ├── season.ts              # business rules (pure functions)
│   │   └── storage.ts             # the only file that touches localStorage
│   ├── utils/date.ts              # local dates and season year
│   ├── views/
│   │   ├── bucket-list/
│   │   ├── daily-activity/        # surprise block, shown inside Home
│   │   ├── home/
│   │   └── tracker/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

Domain types live in a single `models` folder, since separate `interfaces` would have duplicated them.

## 🕯️ Getting Started

You need **Node.js 20 or later** and npm. From the folder that contains `package.json`:

```bash
npm install
npm run dev
```

Then open the address Vite prints in the terminal (usually `http://localhost:5173`).

## 🔔 Available Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks, then builds for production into `dist/` |
| `npm run preview` | Serves the production build locally |

## ❄️ Data Persistence

Data is stored in `localStorage` under the key `christmas-bucket-list`, grouped by season:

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

- **Seasons don’t mix.** Each year has its own list and history. January 1–6 still counts towards the previous Christmas.
- **One surprise per day.** It is chosen at random from pending activities when you open the envelope, and saved under that date.
- **History keeps its memory.** A surprise stores a copy of the text, so its history entry survives later edits or deletion. Deleting an activity does remove its completion record and changes the counts.
- **Careful with bad data.** If the stored data can’t be read, the app shows a warning and does not overwrite it.

Data belongs to one browser on one device. Clearing site data erases it.

<p align="center">♥ Made for slow December evenings ♥</p>
