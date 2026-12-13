# Guess by Hints

A React web app where you guess movies or books from AI-generated hints.

## Game rules

- Pick movies or books. Each round hides one title and starts with a single hard hint.
- Reveal up to 5 hints. Each one gives more away than the last.
- You have 3 wrong guesses per round.
- A correct guess scores 30 points, minus 5 per hint shown (including the first) and 5 per wrong guess.
- After 3 wrong guesses the title is revealed and your score starts over.
- Score and stats last until you leave the game or reload the page. They are not saved.

## Setup

Requires Node 22.12 or newer.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env` and add your Gemini API key as `GEMINI_API_KEY`:

   ```bash
   cp .env.example .env
   ```

3. Start the development server:

   ```bash
   npm start
   ```

To play without an API key, add `?demo=1` to the URL, e.g. `/movie?demo=1`.

## Checks

```bash
npm run check
npm test
```

## How the API key is protected

The browser only asks `/api/gemini` for a movie or book round. The server function in `api/gemini.js` writes the prompt and adds the key, so the key never reaches the browser and the endpoint cannot be used for other prompts.

## Technologies

React 18, Vite, Vitest, React Router, styled-components, Axios, Google Gemini API, Vercel Functions
