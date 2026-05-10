# Typographic Scale Generator

A single-page tool for generating and copying typographic scales as CSS custom properties.

![Light mode and dark mode screenshots](https://placeholder)

## Features

- **8 scale ratios** — Minor Second through Golden Ratio, controlled by a slider
- **Editable base size** — 12–24px, defaults to 16px
- **3 font families** — Inter, Georgia, System Mono
- **Live preview** — "The quick brown fox jumps over the lazy dog" rendered at each step
- **7 tokens** — `xs`, `sm`, `base`, `lg`, `xl`, `2xl`, `3xl`
- **Copy as CSS** — copies a full `:root { }` block with all `--text-*` custom properties; includes `font-size` when base differs from 16px
- **Dark mode** — respects `prefers-color-scheme`, toggleable

## Scale tokens

| Token | Exponent |
|-------|----------|
| xs    | −2       |
| sm    | −1       |
| base  | 0 (1rem) |
| lg    | +1       |
| xl    | +2       |
| 2xl   | +3       |
| 3xl   | +4       |

Line height is calculated as `1.28 − 0.32 × ln(size)`, giving tighter leading at larger sizes.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

Requires Node ≥ 18.

## Tech

React 18 · Vite 5 · plain CSS custom properties
