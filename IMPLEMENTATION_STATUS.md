# Deployment pending Pages source change
Nicole approved pushing, merging, changing Pages to Actions and deploying to mccormackn.com. Do not change DNS or visibility. Preserve HTTPS enforcement.

- [x] Pushed portfolio-v2 (site df001a8) and verified remote tag original-site-pre-redesign at d5939bea8860826fb74ce159890e9690463cdbb2, the original main commit.
- [x] GitHub Actions run 48918900016 passed install, Astro check, tests, build and CNAME comparison. Publish steps correctly skipped on branch push. github-pages environment allows main.
- [ ] GitHub returned HTTP 403 for the Pages source update. Last check showed legacy main /, HTTPS enforced, original homepage HTTP 200 over TLS. Owner needs Settings → Pages → Build and deployment → Source → GitHub Actions.
- [ ] Next verify build_type workflow, cname and https_enforced, confirm main has not diverged, merge validated branch, dispatch site.yml on main with deploy=true and monitor. Verify live routes, navigation, assets and archive before recording completion. No redesign deployment yet.

- [x] Inspect original and preserve history. public/archive/original fixes favicon path, incorrect alt, width, missing script reference, small screens and reduced motion. Only referenced assets copied. Original headshots excluded from output.
- [x] Static Astro at /, Node 24, npm lock, shared src/Layout.astro and site.css, local fonts and Lucide, public/lake.png pixel artwork, original signature masked on About. src/content.ts and src/pages contain approved copy. Validate slugs at build. Check indexed references before reordering arrays.
- [x] Routes, skills and gallery filters, experience disclosures, five printable HTML résumé views, settings, allowlisted playground terminal and synthetic src/Tracker.astro. Optional API lab and later work in BACKLOG.md.
- [x] npm test and node tests/unit.mjs (3 cases), npm run check (0 diagnostics), npm run build (23 pages plus static archive), cmp CNAME dist/CNAME, git diff --cached --check and targeted sensitive string review passed. Initial font import and heading shorthand corrected. In restricted workspace use HOME=/tmp ASTRO_TELEMETRY_DISABLED=1 for Astro.
- [x] With python -m http.server 3000 --directory dist running, node tests/browser.mjs passed in Chromium. 24 HTML routes, 57 local targets, 390/1440 widths, selected 320px enlarged text checks, keyboard, accessibility tree, axe on redesigned routes and homepage presets, reduced motion emulation, settings persistence/reset, interactions and print. AI emphasis printed one page. Screenshots in /tmp/nem-shots. No live screen reader, Safari, Firefox, production deployment test.
- [ ] Review npm audit (four moderate findings via css-what in Astro/SVGO build tools, no high/critical). No untrusted input processed by these tools. Forced fix downgrades Astro to 5, monitor compatible releases.
- [ ] GitHub only until LinkedIn confirmed. No approved résumé PDFs or email supplied. Recommend live assistive technology review before launch.

Reproduce with npm ci, npm run build and npm run preview. Only publish dist.
