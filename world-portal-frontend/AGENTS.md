<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Design system: Joshua Miller's WorldStreet DS (since 8 Dec 2026)

This app is on Joshua Miller's WorldStreet design system (https://worldstreet-ds.vercel.app). It supersedes the
brand, font and "serif-italic accent" notes in CLAUDE.md.

- **Foundation:** `worldstreet/` (repo root of this app) is synced from the `@worldstreet` registry in
  `components.json`: `npx shadcn@latest add @worldstreet/foundation --overwrite`. Never edit it, never run its
  `setup.mjs` (it would rewrite `src/app/globals.css`), and never `--overwrite` a component. The CLI also rewrites
  `src/lib/utils.ts`: merge its `cn` back with this app's helpers afterwards. Read `worldstreet/DESIGN.md`.
- **Token bridge** (`src/app/globals.css`): the DS defines the shadcn names (`--background`, `--card`, `--muted`,
  `--border`, `--ring`, `--destructive`, `--sidebar`, `--chart-1..5` …) for both themes, so they are not set here.
  The app's own names point at the DS: `--primary` → `--ws-brand-text` (it is mostly text), `--primary-button` →
  `--ws-brand-solid`, the status `-text`/`-wash` pairs → `--ws-*-text`/`--ws-*-bg-subtle`, `--field` →
  `--ws-surface-hover`, the `brand-*` ramp → `--color-azure-*`, `cyan-*` → `--color-sky-*`, `ink-*` → zinc.
  Components keep their class names. Tailwind's default text/weight/leading/tracking/shadow/ease steps are
  restored after the DS (it replaces them). The admin's gold palette (`html[data-palette="worldstreet"]`) is
  untouched.
- **Brand and theme:** `data-platform="embassy"` on `<html>` (DS sky blue `#00BAF4`); next-themes' `html.dark` is
  the DS's dark switch.
- **Fonts:** Geist (text), Manrope for headings of 24px and up and for `.heading-serif`, Geist Mono; no next/font.
- **Chrome:** the applicant top bar is `liquid-glass` on its own `-z-10` layer. Never put liquid glass inside a
  mask, filter or opacity ancestor (`.glass-3d`, `Reveal`). The public site header keeps its dark water glass.
- **Credit (DS licence, keep it):** the site footer and the WsRail link to worldstreet-ds.vercel.app, naming
  Joshua Miller.
- Not done yet: icons are still lucide (`@worldstreet/icons` is installed, unused).
