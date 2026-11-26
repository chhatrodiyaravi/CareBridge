# CareBridge – Volunteer Assistance Network

CareBridge is a React frontend scaffold built with Vite. It currently includes
placeholder routes and shared setup only; application features will be added
later.

## Requirements

- Node.js (current LTS recommended)
- npm

## Install and run

From this directory:

```bash
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Available commands

- `npm run dev` — start the development server with hot reload
- `npm run build` — create a production build in `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint

## Project structure

```text
src/
  components/common/  Shared presentational components
  layouts/            Shared route layouts
  pages/              Placeholder pages by application area
  routes/             React Router route definitions
  assets/             Imported static assets
public/               Static files served as-is
```

Tailwind CSS v4 is integrated through `@tailwindcss/vite`; its stylesheet is
loaded from `src/index.css`. There is no separate Tailwind configuration file
because this starter does not need custom theme settings.
