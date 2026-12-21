# Hoople

A Wordle-style guessing game for NBA fans. Guess a player, see how they compare to the mystery player, and use the clues to narrow it down.

**[Play Hoople](http://jcbhoople.netlify.app)**

<!-- Add a screenshot or GIF of a game in progress, then uncomment:
![Hoople game in progress](docs/screenshot.png)
-->

## How to play

Type an NBA player's name and submit your guess. Hoople compares that player to the mystery player in seven categories:

| Category | Green | Yellow |
| --- | --- | --- |
| Conference | Same conference | – |
| Division | Same division | Same conference, different division |
| Team | Same team | Same division, different team |
| Position | Same position | – |
| Jersey number | Exact match | Within 5 |
| Age | Exact match | Within 3 years |
| Experience | Exact match | Within 3 years |

For jersey number, age and experience, an arrow shows whether the mystery player's number is higher (↑) or lower (↓).

There's no guess limit. If you're stuck, choose **I give up** to reveal the answer.

## Features

- 443 players across all 30 NBA teams
- Name matching that ignores capitalization, accents and punctuation, so `deaaron fox` finds De'Aaron Fox
- A win counter for the current session
- A responsive layout for phones and desktops

## Built with

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [react-confetti](https://github.com/alampros/react-confetti)
- Plain CSS
- Hosted on [Netlify](https://www.netlify.com/)

## Run it locally

You'll need Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/josephcbcuevas/hoople.git
cd hoople
npm install
npm run dev
```

Then open the local URL shown in your terminal. No API keys or environment variables are needed.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks the code and builds for production |
| `npm run preview` | Serves the production build locally |
| `npm run typecheck` | Runs the TypeScript compiler without building |
| `npm run lint` | Runs ESLint |

## Project structure

```text
src/
├── App.tsx            Page title and instructions
├── players.json       Player data
├── assets/teams.json  Teams in each conference
└── components/
    ├── Board.tsx      Game state, guess form and win counter
    ├── Guess.tsx      Compares a guess to the mystery player
    └── Tile.tsx       One clue, with its color and arrow
```

Player data is stored in the repo as static JSON, so teams, ages and jersey numbers can go out of date.

<!-- Optional, in your own words:
## What I learned
Why you moved the project to TypeScript, what was hard, and what it caught.
-->
