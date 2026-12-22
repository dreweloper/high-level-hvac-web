# High Level HVAC — website

Marketing site for an HVAC company in South Carolina (USA). Bilingual EN/ES, light/dark themes.

## Stack

- **Astro**, static output, TypeScript strict. Node 24, pnpm.
- **Cloudflare Workers** (static assets). Workers Builds deploys `main` to production and every other branch to a preview URL. See `README.md`.

## Commands

| Command                                 | What it does                                         |
| --------------------------------------- | ---------------------------------------------------- |
| `pnpm dev`                              | Dev server                                           |
| `pnpm build` / `pnpm preview`           | Production build into `dist/` / serve it locally     |
| `pnpm check`                            | `format:check` → `lint:check` → `typecheck` → `test` |
| `pnpm format:check` / `pnpm format:fix` | Prettier                                             |
| `pnpm lint:check` / `pnpm lint:fix`     | ESLint + Stylelint                                   |
| `pnpm typecheck`                        | `astro check` (TypeScript and `.astro` diagnostics)  |
| `pnpm test` / `pnpm test:watch`         | Vitest, single run / watch mode                      |

## Structure

- `src/pages/` — routes. Import from `src/` with the `@/*` alias.
- `src/layouts/` — page shells. Every page uses `BaseLayout` (head tags, header, footer, skip link).
- `src/components/` — Astro components.
- `src/lib/` — pure helper functions, with unit tests.
- `src/data/site.ts` — business details, internal URLs and navigation links. Never hardcode them in pages or components.
- `src/assets/` — images processed by Astro.
- `src/styles/` — global CSS, loaded through `global.css`: tokens, reset, typography, buttons, motion.
- `public/` — files served as they are; `_headers` sets Cloudflare response headers.
- `__tests__/` — unit tests, mirroring the project tree.
- `astro.config.mjs`, `wrangler.jsonc` — site and Worker config. Every URL ends with a slash; the two files must agree on that.
- `.claude/skills/` — workflow skills.

Add new top-level folders here when an issue introduces them.

## Language

- Everything in the repo is in **English**: code, comments, docs, commit messages, PR titles and bodies, new issues.
- Existing issues are in Spanish: leave them as they are and write comments on them in Spanish.
- Talk to the user in **Spanish**.

## Workflow

- Source of truth: GitHub issues + project board #5. One issue = one branch = one PR.
- Skills: `/start-issue <n>` → implement → `/verify` → `/ship` (opens the PR prefilled in the browser; the user creates it) → user reviews preview and squash-merges → `/finish-issue`. `/new-issue` adds work.
- Only the user can launch these skills. Always say explicitly when everything is ready for the next one.
- Branches: short-lived, `<type>/<issue>-<slug>` off `main`. Never commit or push to `main` directly. Never merge PRs — the user does.
- `main` is protected by a ruleset with no bypass: PR required, squash merge only, the CI job `checks` must pass on a branch that is up to date with `main`, no force pushes or deletion.
- **No AI attribution anywhere**: no `Co-Authored-By` trailers, "Generated with…" lines or any mention of Claude/AI in commits, PRs, issues, code or docs.
- Never commit without first proposing the message, the files and the exact commands, then waiting for approval (`/ship` does this).
- Commits and PR titles: Conventional Commits (`feat`, `fix`, `chore`, `ci`, `docs`, `content`, `refactor`).
- PRs are minimal: use `.github/pull_request_template.md` and end with `Closes #<n>`.
- Edit **one file at a time**: the write-permission prompt is the approval. Write one file per step, in order, and once it is approved go straight to the next without stopping to explain. Never queue several writes before they are approved. Summarize at the end.

## Code conventions

- **i18n:** English at `/`, Spanish at `/es/` (Astro's built-in i18n, `prefixDefaultLocale: false`). Every page and UI string exists in both languages.
- **Styles:** `tokens.css` has two layers: the palette (`--brand-*`, `--ink-*`…), used only in that file, and the semantic tokens (`--color-bg`, `--color-text`…), used everywhere else. Never write literal colors in components; Stylelint rejects them.
- **Component styles:** each `.astro` file keeps its own styles in a scoped `<style>` block. `src/styles/` is only for global styles. If a `<style>` block gets too long, split the component.
- **Breakpoints:** `40rem` (phones below it) and `64rem` (desktop navigation from there up), written as `@media (width >= 40rem)`.
- **Themes:** the page follows the system preference until the visitor uses `ThemeToggle`, which saves the choice and sets `data-theme="light"` / `"dark"` on `<html>`. The same attribute on a section keeps that section in one theme. Tokens that change with the theme use `light-dark(<light>, <dark>)`; images with one file per theme use `display: var(--show-light)` / `var(--show-dark)`. `ThemeHead` goes in `<head>` and repeats the values of `--color-bg` for `theme-color`: keep them in step.
- **Fonts:** Inter (body) and Manrope (headings), configured in `astro.config.mjs` with Astro's fonts API and served from our own domain.
- **Tests:** Vitest, in `__tests__/` at the root, mirroring the path of the code they test: `src/i18n/utils.ts` → `__tests__/src/i18n/utils.test.ts`. Unit-test pure logic (i18n helpers, form validation, build scripts), not markup.

## Tooling conventions

- **Node:** version pinned in `.nvmrc`; package manager pnpm.
- **Prettier:** `printWidth: 100`, `singleQuote: true`, `trailingComma: "none"`, plus `prettier-plugin-astro`.
- **ESLint** (flat config): `@eslint/js` recommended, `typescript-eslint` recommended, `eslint-plugin-astro` (with its `jsx-a11y-recommended` config), `eslint-plugin-jsx-a11y-x` (fork of `eslint-plugin-jsx-a11y`, compatible with ESLint 10), `eslint-plugin-simple-import-sort` (imports and exports as errors), `eslint-config-prettier` last.
- **Stylelint:** `stylelint-config-standard` + `stylelint-config-recess-order` (property order). Class names in kebab-case.
- **TypeScript:** extends `astro/tsconfigs/strict`, plus `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, `verbatimModuleSyntax`.
- **VS Code:** format on save with Prettier; ESLint and Stylelint fix-all on save (`editor.codeActionsOnSave`).
