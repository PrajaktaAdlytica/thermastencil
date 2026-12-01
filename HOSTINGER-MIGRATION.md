# ThermaStencil Hostinger migration — 1 December 2026

## Published

- Live site: https://thermastencil.com
- WWW: https://www.thermastencil.com
- Funding article: https://thermastencil.com/news/redqueen-fund-investment
- Repository: https://github.com/PrajaktaAdlytica/thermastencil — main.
- Hostinger deployment target: cuddly-tan-woodpecker-03.hostingersite.com, with thermastencil.com attached to that same document root.
- Automatic deployment is enabled for PrajaktaAdlytica/thermastencil, main, with Node 24, React/Vite, build script build and output dist/client. A push-triggered deployment was observed, not just a saved setting.
- Content release: bee2eb6d01bd6265a92fd1c7ad29424ab16c0e19. The public /release.json identified this commit on both preview and live domains. Later documentation commits also redeploy automatically and can be verified using that endpoint.

## Data and content

The confirmed Notion row supplies Czechia, the exact Praha address, RedQueen Fund, USD 775,000 and 9 July 2026. The owner explicitly finalized those entries for publication. Funding remains USD; annual program pricing displays 60 000 CZK under the country-currency instruction. This is not described as a foreign-exchange conversion. The funding announcement appears above every page hero, with a full news article. Contact email is a plain SPAN with aria-disabled=true, with no mailto link. Fictional evidence and preview-only form/authentication boundaries remain visible.

The portfolio row's Git, Deployed Site and Announcement URL now point to this repository and the verified live domain/article.

## DNS and HTTPS

Hostinger's parked-domain attachment reset the zone automatically. The previously saved MX, SPF and DMARC records were immediately restored and compared against the saved values, including TTLs. Their exact contents remain unchanged. The final web records route through Hostinger CDN. See qa/hostinger-dns-2026-12-01.json. No domain belonging to another startup was changed.

An SSL installation was requested for thermastencil.com. Valid HTTPS was verified without bypassing certificate checks on apex and WWW. The homepage, news article and nested demo route return 200. The initial preview deep-link 404 was fixed by committing a standard SPA fallback in public/.htaccess and using the React frontend preset.

## QA evidence

- All seven tests and the production build pass.
- 29 local desktop routes and 29 local mobile routes checked announcement coverage, H1s, overflow and absence of mailto links.
- 27 linked routes checked on the live Hostinger domain at 390 px: no horizontal overflow, missing announcement, failed completed image, duplicate H1 or linked email.
- Live pricing verified 60 000 CZK, contact address matches the Notion string exactly, and email is unlinked and aria-disabled.
- Source modal opens on the live demo, shows localized dates, and closes with Escape. Console check returned no errors or warnings.
- qa/funding-desktop-2026-12-01.jpg; qa/funding-mobile-2026-12-01.jpg; qa/hostinger-live-mobile-2026-12-01.jpg; qa/hostinger-live-routes-2026-12-01.json; qa/publication-mobile-2026-12-01.json.

## Vercel retirement — owner confirmation pending

Only the dedicated thermastencil project in the adlytica team is targeted. No shared runtime or storage dependency was identified; the website is a self-contained static frontend.

After live Hostinger verification, the Vercel project was paused. Its three public aliases and latest immutable deployment returned 503 DEPLOYMENT_PAUSED. The original immutable deployment returned a Vercel Authentication redirect, not the public website. Existing deployments have not been permanently deleted.

The Vercel connector explicitly returns requires_user_action for permanent project deletion and provides an owner-confirmation link:
https://vercel.com/d?to=%2Fadlytica%2Fthermastencil%2Fsettings%2Fgeneral%23delete-project&title=Review+in+Vercel

The owner must confirm Delete Project in Vercel to remove the project and its remaining deployment history. The Hostinger site is already live and does not depend on that confirmation. Verify the old Vercel URLs again after deletion; a paused response is not proof of permanent removal.
