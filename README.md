Three.js + React (Vite) Starter

Quick start

1. Open a terminal in the project root (where `package.json` and `index.html` live).

2. Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

3. Open the URL shown by Vite (usually http://localhost:5173).

What it contains

- `index.html` — Vite entry that mounts the React app.
- `package.json` — scripts and dependencies for Vite + React + three.
- `src/main.jsx` — React entry that mounts `App`.
- `src/App.jsx` — top-level React component.
- `src/ThreeScene.jsx` — three.js scene implemented as a React component.
- `src/styles.css` — minimal styles.

Notes

- This uses local `three` via npm so imports use `three` and `three/examples/jsm/...`.
- If you previously used the standalone `index.html` example, it is replaced by the React app entry.
- To build for production run `npm run build` and serve the `dist` folder.
