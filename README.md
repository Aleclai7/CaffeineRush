# Caffeine Rush

A caffeine tracker built with React and Vite. Pick the drinks you've had and see your total for the day, how close you are to the 500 mg daily limit, and an animated heartbeat that speeds up as your intake rises.

## Features

- Seven drinks to choose from: Espresso, Latte, Black Tea, Matcha Latte, Coca-Cola, Red Bull and Monster Energy
- Click a card to add a drink, and use the `+` / `−` buttons on the card to change the count
- Hover over a card to preview its caffeine in your total before adding it
- Live summary with total caffeine, a status badge, a progress bar, estimated BPM and a list of selected items
- Reset button to clear everything

Selections are kept in memory only, so refreshing the page clears them.

### Status levels

| Total caffeine | Status            |
| -------------- | ----------------- |
| Under 200 mg   | Perfectly Chill   |
| 200–399 mg     | Getting Energized |
| 400 mg and up  | Maximum Buzz!     |

## Requirements

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (npm comes with it)

The app runs entirely in the browser, so it doesn't need a backend, database, API keys or `.env` file. The Poppins font loads from Google Fonts, so a fallback font is used when offline.

## Getting started

```bash
npm ci
npm run dev
```

Then open http://localhost:5173.

## Scripts

| Command           | What it does                                 |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Starts the dev server with hot reloading     |
| `npm run build`   | Creates a production build in `dist/`        |
| `npm run preview` | Serves the production build locally          |
| `npm run lint`    | Runs ESLint                                  |

## Project structure

```
src/
├── main.jsx        # Entry point
├── App.jsx         # Drink data, selection state and summary panel
├── App.css         # Layout and summary panel styles
├── Drinkcard.jsx   # Individual drink card
├── Drinkcard.css   # Drink card styles
└── index.css       # Global styles and font import
```

To add or change a drink, edit the `drinks` array at the top of `src/App.jsx`. Each drink's `color` value is used as a CSS class, so a new drink needs matching styles.

## Built with

- [React 19](https://react.dev/)
- [Vite 7](https://vite.dev/)
- [Framer Motion](https://motion.dev/)

## Disclaimer

Caffeine amounts and the estimated BPM are rough figures for fun, not medical advice.
