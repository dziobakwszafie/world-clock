# World Clock

React + TypeScript + Vite application with an interactive world timezone map.

## Stack

- **React 18** + **TypeScript**
- **Vite** – dev server & bundler
- **react-simple-maps** – SVG world map (Natural Earth projection)
- **countries-and-timezones** – country → UTC offset mapping

## Quick Start

```bash
npm install
npm run dev
```

App runs on url: http://localhost:5173

## Build & Deploy

```bash
npm run build      # builds to /dist
npm run preview
```

## Test

4 tests available
4 tests passing

```bash
npm run test
```

## Pre-commit

The **pre-commit** hook runs on each **`git commit`**: `eslint --fix` on staged `*.ts`/`*.tsx` (lint-staged), then `tsc --noEmit`. Skip: `HUSKY=0 git commit`. Full lint: `npm run lint`.
