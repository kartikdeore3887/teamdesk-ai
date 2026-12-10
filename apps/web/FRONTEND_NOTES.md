# TeamDesk AI frontend source

This archive contains the frontend source from the uploaded `web.zip`.

## Stack
- React + TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Lucide React icons

## UI cleanup
- Kept the uploaded glass-style TeamDesk AI Dashboard, Sidebar, Header, and AI Chat page.
- Removed the unused shadcn-generated UI component directory and `components.json`.
- Removed unused shadcn-related direct dependencies (`shadcn`, `radix-ui`, `class-variance-authority`, and `cn`).
- Kept the existing chat API request to `http://localhost:5000/api/chat`.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

Note: The source TypeScript check (`npx tsc -b`) passed in the preparation environment. Vite's production build could not be completed there because the uploaded `node_modules` did not contain the Linux Rolldown native optional binding. Reinstall dependencies on your target machine with `npm install` before building.
