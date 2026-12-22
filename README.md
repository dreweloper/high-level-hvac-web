# High Level HVAC — website

Marketing site built with Astro and deployed on Cloudflare Workers (static assets).

## Getting started

Requires Node 24 (pinned in `.nvmrc`) and [pnpm](https://pnpm.io/installation).

```bash
nvm use
pnpm install
pnpm dev
```

The site runs at `http://localhost:4321`.

No environment variables are needed yet.

## Scripts

| Script                             | What it does                                         |
| ---------------------------------- | ---------------------------------------------------- |
| `pnpm dev`                         | Start the dev server                                 |
| `pnpm build`                       | Build the site into `dist/`                          |
| `pnpm preview`                     | Serve the production build locally                   |
| `pnpm check`                       | Run the format, lint and type checks, then the tests |
| `pnpm format:check` / `format:fix` | Prettier                                             |
| `pnpm lint:check` / `lint:fix`     | ESLint and Stylelint                                 |
| `pnpm typecheck`                   | `astro check` (TypeScript and `.astro` diagnostics)  |
| `pnpm test`                        | Run the unit tests once (Vitest)                     |
| `pnpm test:watch`                  | Run the unit tests in watch mode                     |

## Contributing

Work starts from a GitHub issue: one issue, one branch (`<type>/<issue>-<slug>`), one PR. Commits and PR titles follow [Conventional Commits](https://www.conventionalcommits.org).

`main` is protected: changes go through a PR, CI must pass on an up-to-date branch, and PRs are squash-merged.

## Deployment

Workers Builds is connected to this repository and deploys on every push:

| Branch    | Command                      | Result                                     |
| --------- | ---------------------------- | ------------------------------------------ |
| `main`    | `pnpm exec wrangler deploy`  | Production                                 |
| Any other | `pnpm exec wrangler preview` | Preview URL, posted as a comment on the PR |

Both run `pnpm build` first. The Worker is configured in `wrangler.jsonc`; the build settings live in the Cloudflare dashboard (**Settings > Builds**).

Previews are public to anyone with the URL. No `*.workers.dev` URL is indexed: Cloudflare adds `noindex` to previews and `public/_headers` adds it to production.
