# Samiz Play — Interactive Web Games

Three small, English-language browser games built through an AI-assisted product development workflow. This is a standalone portfolio edition of the publicly available games on Samiz AI.

| Game | Interaction | Live demo |
| --- | --- | --- |
| Word Hunt | Guess a five-letter word in six attempts; duplicate-aware color feedback, physical and on-screen keyboards | [Play live](https://www.samizai.com/word-game) |
| Color or Word? | 30-second color identification challenge, score, streak, and browser-local personal best | [Play live](https://www.samizai.com/color-game) |
| Mini Crossword | Six intersecting English clues, keyboard, checking, and optional hints | [Play live](https://www.samizai.com/crossword) |

## Run locally

No build or package installation is required. Open `index.html` in a browser, or serve the directory:

```sh
python -m http.server 8000
```

Visit http://localhost:8000.

## Implementation

- Vanilla HTML, CSS and JavaScript, with responsive layouts and accessible keyboard controls.
- Game rules, state and scoring run in the browser.
- Word Hunt has a curated answer list and accepts any five-letter A–Z guess.
- Browser-local storage records only a score in the color challenge.

## Tests

Run `node test-logic.cjs` (Node.js 20+). The automated tests exercise game initialization, scoring, winning, hints and resetting through a lightweight DOM simulation. They are not end-to-end mobile tests.

## Development approach

I defined the game mechanics and user flows, used AI assistance for code generation and iteration, and reviewed the playable results. This portfolio repository contains only the isolated game code; no business backend, account data or commercial systems.

**Hamed Samizadeh** · [Samiz AI](https://www.samizai.com/) · [LinkedIn](https://www.linkedin.com/in/hamed-samizadeh-b0b22b176/)
