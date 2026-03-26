# elm-starter

Minimal Elm application scaffolded around Vite, with a TypeScript bootstrap and Tailwind CSS + DaisyUI for styling.

## Summary

This repo is a small starter project for building Elm apps inside a modern Vite workflow. The browser entrypoint lives in TypeScript, imports the Elm module, and mounts `Elm.Main` into `#app`. Styling is handled through Tailwind CSS v4 with the DaisyUI plugin.

At the moment, the Elm app is intentionally minimal: it starts a `Browser.document`, ignores the incoming flag, and renders a centered `"Hello"` heading on a DaisyUI background.

## Stack

- Elm 0.19.1
- Vite 8
- TypeScript 5.9
- Tailwind CSS 4
- DaisyUI 5
- `vite-plugin-elm`

## Project Layout

```text
.
├── elm.json
├── index.html
├── package.json
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── Main.elm
│   ├── elm.d.ts
│   ├── main.ts
│   └── style.css
└── vite.config.ts
```

## How It Works

- [`src/main.ts`](/home/notnull/projex/elm-starter/src/main.ts) loads global CSS, imports the compiled Elm module, and mounts it into the DOM.
- [`src/Main.elm`](/home/notnull/projex/elm-starter/src/Main.elm) defines the app with `Browser.document`.
- [`src/style.css`](/home/notnull/projex/elm-starter/src/style.css) enables Tailwind and DaisyUI.
- [`vite.config.ts`](/home/notnull/projex/elm-starter/vite.config.ts) wires up Tailwind, Elm compilation, and a small dev-only workaround for an empty HMR dependency issue emitted by `vite-plugin-elm`.

## Scripts

```sh
pnpm dev
pnpm build
pnpm preview
```

## Run Locally

```sh
pnpm install
pnpm dev
```

Then open the local Vite URL shown in the terminal.

## Current State

This is a starter rather than a finished application. The main value in the repo today is the working integration between:

- Vite as the dev/build tool
- Elm as the UI runtime
- TypeScript as the bootstrapping layer
- Tailwind CSS and DaisyUI as the styling system
