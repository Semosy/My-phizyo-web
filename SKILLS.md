# Skills

## Commands
- `npm install`
- `npm run typecheck` compiles `ts/` into `js/`
- `npm run dev` / `npm run build` / `npm test`

## Rules
- No README files for new work, no comments or Arabic text inside code (UI strings live in `data/i18n`).
- Edit `ts/depth.ts`, never `js/depth.js`.
- Animations must be gated by `.fx-on`.
- Imported data passes through `migrate()` in `js/core.js`.

## Done in this task
- Visual effects: `ts/depth.ts`, `css/depth.css`.
- Security: sanitised imported IDs and currency, frame busting, CSP upgrade, pinned Trivy, no persisted checkout credentials.
- Workflows: latest action majors, Node 22/24.

## Security rules
- With app lock on, every export must be encrypted or PIN-gated.
- Data at rest is NOT encrypted yet (IndexedDB/localStorage).
