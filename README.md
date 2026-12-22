# High Level HVAC — website

Marketing site built with Astro and deployed on Cloudflare Workers (static assets).

## Deployment

Workers Builds is connected to this repository and deploys on every push:

| Branch    | Command                      | Result                                     |
| --------- | ---------------------------- | ------------------------------------------ |
| `main`    | `pnpm exec wrangler deploy`  | Production                                 |
| Any other | `pnpm exec wrangler preview` | Preview URL, posted as a comment on the PR |

Both run `pnpm build` first. The Worker is configured in `wrangler.jsonc`; the build settings live in the Cloudflare dashboard (**Settings > Builds**).

Previews are public to anyone with the URL. No `*.workers.dev` URL is indexed: Cloudflare adds `noindex` to previews and `public/_headers` adds it to production.
