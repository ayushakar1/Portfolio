# Portfolio

Ayusha Kar's personal portfolio site, built with [React](https://react.dev) and [Vite](https://vite.dev).

## Requirements

- [Node.js](https://nodejs.org) 24.x (includes npm)

## Run locally

```bash
git clone https://github.com/ayushakar1/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open the URL printed in the terminal, by default <http://localhost:5173>. The page updates automatically as you save changes.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally (run `npm run build` first) |
| `npm run lint` | Checks the code with Oxlint |

## Project structure

```text
index.html            HTML entry point
src/main.jsx          Mounts the React app
src/data.js           All site text: profile, experience, projects, skills
src/App.jsx           Page layout and components
src/graphics/         Interactive canvas graphics, project demos and skill map
src/App.css           Design tokens and component styles
src/index.css         Loads the site typeface (Geist)
vite.config.js        Vite configuration
old_project_backup/   Previous plain HTML/CSS/JS version, kept for reference
```
