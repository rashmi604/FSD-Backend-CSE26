# Experiment 2: CRUD Operations on Files Using `fs` Module

## Objective
Perform Create, Read, Update, Rename, and Delete (CRUD) operations on files using Node.js's built-in `fs` module.

## Files
- `sync-crud.js` — Synchronous CRUD (`writeFileSync`, `readFileSync`, `appendFileSync`, `renameSync`, `unlinkSync`).
- `async-crud.js` — Modern asynchronous CRUD using `fs.promises` with `async/await`.
- `callback-crud.js` — Traditional callback-based asynchronous CRUD.

## How to Run
```bash
npm run sync
npm run async
npm run callback
```

Each script creates a temporary folder, performs all CRUD operations while logging each step, and cleans up automatically afterward.
