# Portfolio Explorer demo

A small page for trying out the `PortfolioExplorer` component while working on
the library. It renders the component straight from `../src`, so changes show
up immediately without building or publishing the package. It is not part of
the published package.

## Running it

Requires Node 20.19+ or 22.12+.

```sh
# from the repository root: installs the library's own dependencies,
# which the component's source imports
npm install

# then, in demoapp/
npm install
npm start
```

Open the URL Vite prints (http://localhost:5173 by default).

## Sample data

Sample portfolios live in `src/data/`. `App.tsx` chooses which one is shown;
`exampleDataSizing.json` covers team-bar sizing edge cases.

## Scripts

- `npm start`: development server with hot reload
- `npm run build`: production build into `dist/`
- `npm run preview`: serve the production build locally
