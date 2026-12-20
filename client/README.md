# Cattle Corner frontend

## Backend URL

If you deploy the frontend and backend separately, set `VITE_API_URL` in the frontend hosting service's build environment before running `npm run build`.

```env
VITE_API_URL=https://your-backend.example.com
```

Use the public backend URL without the `/api` suffix. Rebuild the frontend whenever the URL changes. Vite includes this value in the browser bundle, so keep credentials in the backend environment.

For local development, `npm run dev` defaults to `http://localhost:5000`. Copy `.env.example` to `.env.local` if you need to override it. A production build without `VITE_API_URL` sends requests to `/api` on the frontend's own origin, which works when your host routes those requests to the backend.

## React and Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
