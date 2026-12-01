# Memory Game

A browser-based card matching game built with React. Find all five matching pairs of cards as quickly as you can.

## Features

- Ten cards arranged as five matching pairs.
- Cards are shuffled whenever you start a new game.
- An attempts counter in the top-left counts each pair of cards selected.
- A timer in the top-right starts with a new game and stops when all pairs are matched.
- A win screen displays your final attempts and time, with an option to start another game.
- Unmatched cards stay visible briefly before turning face down again.
- Responsive layout for desktop and smaller screens.

## Getting started

You need Node.js and npm installed.

1. Install the project dependencies:

   ```sh
   npm install
   ```

2. Start the development server:

   ```sh
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available commands

- `npm start` — run the app in development mode.
- `npm test` — run the test suite.
- `npm run build` — create an optimized production build in `build/`.

## How to play

Select **New Game** to shuffle and reveal the cards face down. Each time you select two cards, the attempts counter increases by one. Match all five pairs to reveal the win screen with your total attempts and elapsed time. Select **New Game** on the win screen to play again.
