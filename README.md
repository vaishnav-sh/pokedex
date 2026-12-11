# pokedex

A terminal Pokedex in TypeScript: a readline REPL on [PokeAPI](https://pokeapi.co) with a React UI via [Ink](https://github.com/vadimdemedes/ink).

![demo](demo.gif)

## Highlights

- **TTL cache:** API responses and sprites cached by URL, evicted by a background reaper
- **Terminal sprites:** PNGs decoded and drawn as 24-bit colour half-blocks, 2 pixels per cell
- **Readline ↔ Ink stdin handoff:** arrow-key pickers with history kept and a non-TTY fallback
- **Windowed list rendering** for large result sets

**Stack:** TypeScript · Node.js · React 19 · Ink 8 · Vitest

## Run

```sh
npm install
npm run dev
npm test
```

Re-record the demo with `vhs demo.tape`.
