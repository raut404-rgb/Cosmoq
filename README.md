# Framer Image Editor Plugin

A Framer plugin that lets you apply filters, crop/resize, and add text & shape overlays to images, then push the result back onto the canvas.

## Features

- **Filters & adjustments** — brightness, contrast, saturation, blur, grayscale, sepia, hue rotate, plus six presets (None, B&W, Vintage, Cool, Warm, Punch)
- **Crop & resize** — free crop, aspect-ratio presets (1:1, 4:3, 16:9, 3:4, 9:16), pixel-precise crop region, optional resize with keep-aspect
- **Text & shape overlays** — text with font size/color/bold/italic; rectangles, ellipses, and lines with fill or stroke
- **Output** — either Replace the selected image in place, or Add the edited image as a new node on the canvas

## Run locally

```bash
npm install
npm run dev
```

This starts a local HTTPS dev server on `https://localhost:5173`.

## Load into Framer

1. Open a Framer project at https://framer.com
2. Open the **Plugins** menu and choose **Open Development Plugin**
3. Paste the dev server URL (`https://localhost:5173`)
4. The plugin window appears in the top-right of the canvas

## How to use

1. Select an image on the canvas — the plugin loads it automatically. Or click **Open…** to pick a file from disk.
2. Edit using the three tabs:
   - **Filters** — drag sliders or pick a preset
   - **Crop** — pick an aspect ratio or type exact pixel values; resize the output below
   - **Overlays** — add text, rectangles, ellipses, or lines and position them
3. Hit **Replace** to overwrite the selected image, or **Add to canvas** to drop the edit as a new node.

## Build & package

```bash
npm run build
npm run pack
```

`pack` produces a `.framerplugin` archive you can submit to the Framer Marketplace.

## Project layout

```
src/
  App.tsx               — root component, tabs, footer actions
  main.tsx              — entry, calls framer.showUI
  types.ts              — Filters, Crop, Overlay types
  styles.css            — uses Framer CSS variables for theming
  utils/
    imageProcessor.ts   — canvas-based render pipeline
  components/
    Preview.tsx         — live canvas preview
    FiltersPanel.tsx
    CropPanel.tsx
    OverlaysPanel.tsx
framer.json             — plugin manifest
vite.config.ts          — Vite + React + mkcert + framer plugin
```

## Notes

- The Framer plugin API surface used here: `framer.showUI`, `framer.subscribeToSelection`, `node.getImage()` / `getUrl()`, `framer.setImage`, `framer.addImage`, `framer.notify`. If Framer's plugin SDK changes minor names (e.g. `image.getUrl` vs `image.url`), adjust in `App.tsx`.
- All image processing runs locally in a `<canvas>` — no network calls, no external services.
