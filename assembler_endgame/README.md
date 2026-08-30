# Assembly: Endgame

A hangman-style word-guessing game built with React, Vite, and Tailwind CSS.

## Game description

Guess the hidden word one letter at a time before you run out of attempts.

- A random word is picked from a fixed word list at the start of each game.
- The word is displayed as a row of blank slots; correctly guessed letters are revealed in place.
- Below the word, an on-screen keyboard (A–Z) lets you pick letters. Each letter can only be guessed once — it turns green if it's in the word, red if it isn't.
- Every wrong guess "loses" one programming language from the language list, shown fading out one by one.
- **You win** once every letter in the word has been revealed.
- **You lose** once wrong guesses exhaust the language list (one fewer wrong guess allowed than there are languages).
- A **Reset** button starts a brand new round with a fresh random word.

## How to run the application

Requires [Node.js](https://nodejs.org/).

```bash
# install dependencies
npm install

# start the dev server (with hot reload)
npm run dev

# lint the project
npm run lint

# build for production
npm run build

# preview the production build locally
npm run preview
```

The dev server prints a local URL (typically `http://localhost:5173`) to open in your browser.

## API documentation

This is a fully client-side app — there is no backend/REST API. "API" here refers to the props each component accepts.

### `App`

Top-level component. Owns all game state via a single `useReducer` (word, hidden word, guessed letters, failed-guess count) and renders every other component below.

### `Header`

Static title and instructions banner. Takes no props.

### `BackgroundMessage`

Displays the win/lose banner.

| Prop     | Type   | Description                                              |
|----------|--------|------------------------------------------------------------|
| `status` | string | Current game status: `"playing"`, `"win"`, or `"lost"`.     |

### `Languages`

Renders the list of programming languages, fading out one per wrong guess.

| Prop              | Type                                    | Description                                          |
|-------------------|-----------------------------------------|-------------------------------------------------------|
| `languages`        | `{ name: string, color: string }[]`     | Full, fixed list of languages to display.              |
| `counterFailures`  | number                                  | Number of wrong guesses so far; determines how many languages are shown as disabled. |

### `HiddenWord`

Renders the word as a row of blank/revealed letter slots.

| Prop         | Type   | Description                                                        |
|--------------|--------|----------------------------------------------------------------------|
| `hiddenWord` | string | The word with unguessed letters replaced by spaces, e.g. `"C  "`.     |

### `AvailableLetters`

Renders the on-screen A–Z keyboard.

| Prop                | Type       | Description                                                              |
|---------------------|------------|-----------------------------------------------------------------------------|
| `wholeWord`          | string     | The full secret word, used to color a guessed letter green or red.          |
| `guessedLetters`     | string[]   | Letters guessed so far.                                                     |
| `status`             | string     | Current game status: `"playing"`, `"win"`, or `"lost"`. Disables all keys when not `"playing"`. |
| `handleLetterClick`  | function   | Callback invoked with the clicked letter, e.g. `handleLetterClick("A")`.     |

### `ResetButton`

Renders the Reset button.

| Prop                  | Type     | Description                          |
|-----------------------|----------|---------------------------------------|
| `onClickResetButton`  | function | Callback invoked on click to start a new round. |
