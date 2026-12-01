# Deploy ThermaStencil on Vercel

The repository root is the Vite application root. This is a static React frontend with local fictional demo state. It needs no environment variables.

1. Open https://vercel.com/new and sign in with the GitHub account that can access PrajaktaAdlytica/thermastencil.
2. Import the thermastencil repository. If it is missing, adjust the Vercel GitHub app's repository access.
3. Select the intended Vercel account/team and use these settings:

| Setting | Value |
| --- | --- |
| Production branch | main |
| Root Directory | repository root (leave default) |
| Framework Preset | Vite |
| Install Command | npm ci |
| Build Command | npm run build |
| Output Directory | dist/client |
| Environment variables | None for this preview |

The committed vercel.json sets the framework, commands, output and SPA fallback. Do not change output to dist: dist/server is a retained Sites worker, not a Vercel server entry point.

4. Click Deploy and wait for Ready. Open the generated deployment URL.
5. Directly open and refresh /products/test-coverage-review, /demo/cases/CR-014 and /pilot. Confirm the favicon and all images load, the source modal opens, and the example export downloads. Existing static files, including /brand/index.html, are served before the SPA fallback.
6. Check the homepage and navigation at phone width. Confirm Reduce motion exposes a complete still page.
7. To add a custom domain, open Project → Settings → Domains, add the domain, then apply the exact DNS records Vercel displays at the DNS provider. Wait for successful verification and HTTPS before sharing the domain.

After the Git integration is connected, future pushes can trigger builds. Changes to the production branch can update the production site; use branches/previews for review.

## Functional scope

Deployment hosts the frontend as built. It does not connect form delivery, real sign-in, report ingestion, model inference, test booking or a database. The UI explicitly labels these boundaries. Before collecting real requests, connect the approved intake service and update operator/privacy details.

## Local preflight

```sh
npm ci
npm test
npm run build
npm run preview
```

The build retains a size advisory for the app and lazy chart chunks. It completes successfully; actual hosted performance remains a post-deploy check.

## Official references

- https://vercel.com/docs/frameworks/frontend/vite
- https://vercel.com/docs/project-configuration/vercel-json
- https://vercel.com/docs/git

## Current production host — 1 December 2026

ThermaStencil is now live at https://thermastencil.com on Hostinger, with Git auto-deployment from main. Use HOSTINGER-MIGRATION.md for the current target and verification evidence. The Vercel instructions above are historical handoff documentation; the Vercel project is paused and awaits owner-confirmed permanent deletion. Do not resume Vercel deployments as part of routine website updates.
