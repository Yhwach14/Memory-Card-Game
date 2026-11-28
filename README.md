# Memory Cards

A memory card game built with React for learning purposes.

Click every Pokémon card once. Click the same card twice and the round ends.

## Screenshot of the game:
<img width="2557" height="1277" alt="memory 1" src="https://github.com/user-attachments/assets/d848d9b8-de25-47b2-b4e8-e75182ccfe0f" />
<img width="2557" height="1271" alt="memory 2" src="https://github.com/user-attachments/assets/09e7c1e1-eec8-4201-b745-f9ac1ac64aa4" /><img width="2557" height="1272" alt="memory 3" src="https://github.com/user-attachments/assets/45c6393a-e6c4-4218-8e9e-54ed8392e277" />



## How to play

1. Click any card. The cards shuffle and your score goes up by 1.
2. Keep clicking cards you haven't clicked yet.
3. Click a card you already picked and the round ends. Your best score is kept.
4. Click all 12 cards without a repeat to win.

## Features

- Cards fetched from the [PokéAPI](https://pokeapi.co/) with loading and error states (and a retry button)
- Cards shuffle on every click using a Fisher-Yates shuffle
- Current score, best score and a progress bar
- Win and lose dialog with a Play again button
- Responsive layout (4, 3 or 2 columns depending on screen width)
- Keyboard accessible, with visible focus styles and reduced motion support

## Built with

- [React](https://react.dev/) (hooks only, no class components)
- [Vite](https://vitejs.dev/)
- [Vitest](https://vitest.dev/) for unit tests
- Plain CSS (grid, custom properties, keyframe animations)

## Getting started

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/your-username/memory-card.git
cd memory-card
npm install
npm run dev
```

Then open the URL printed in the terminal (usually `http://localhost:5173`).

### Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start the dev server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npx vitest run` | Run the unit tests once |
