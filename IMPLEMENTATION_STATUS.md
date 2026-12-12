# Deployed to https://mccormackn.com/
2026-12-12 UTC. Approved portfolio-v2 merged into main by fast-forward at 4909aa6. Original preserved on GitHub at tag original-site-pre-redesign (d5939be). DNS and visibility untouched.

- [x] Branch CI 48919054223 passed. Owner switched Pages to Actions. Confirmed workflow source, custom domain, approved certificate and enforced HTTPS.
- [x] [Deployment 48925406630](https://github.com/nicolelizm/nicolelizm.github.io/actions/runs/48925406630) succeeded. Pages reported built. HTTP returned 301 to HTTPS.
- [x] Live Chromium verification passed for 24 HTML routes, 52 internal destinations and 13 requested assets, with no request or script errors. Clicked through Projects, Featured, Assignment Tracker (40% initial), Archive and original page with loaded image.
- [ ] Next maintenance: monitor GitHub action updates for Node 20 deprecation warnings from upload-artifact v4 and deploy-pages v4. Both ran successfully under Node 24. Future releases use manual Portfolio dispatch on main with deploy enabled.

- [x] Inspect original and preserve history. public/archive/original fixes favicon path, incorrect alt, width, missing script reference, small screens and reduced motion. Only referenced assets copied. Original headshots excluded from output.
- [x] Static Astro at /, Node 24, npm lock, shared src/Layout.astro and site.css, local fonts and Lucide, public/lake.png pixel artwork, original signature masked on About. src/content.ts and src/pages contain approved copy. Validate slugs at build. Check indexed references before reordering arrays.
- [x] Routes, skills and gallery filters, experience disclosures, five printable HTML résumé views, settings, allowlisted playground terminal and synthetic src/Tracker.astro. Optional API lab and later work in BACKLOG.md.
- [x] npm test and node tests/unit.mjs (3 cases), npm run check (0 diagnostics), npm run build (23 pages plus static archive), cmp CNAME dist/CNAME, git diff --cached --check and targeted sensitive string review passed. Initial font import and heading shorthand corrected. In restricted workspace use HOME=/tmp ASTRO_TELEMETRY_DISABLED=1 for Astro.
- [x] With python -m http.server 3000 --directory dist running, node tests/browser.mjs passed in Chromium. 24 HTML routes, 57 local targets, 390/1440 widths, selected 320px enlarged text checks, keyboard, accessibility tree, axe on redesigned routes and homepage presets, reduced motion emulation, settings persistence/reset, interactions and print. AI emphasis printed one page. Screenshots in /tmp/nem-shots. No live screen reader, Safari or Firefox test.
- [ ] Review npm audit (four moderate findings via css-what in Astro/SVGO build tools, no high/critical). No untrusted input processed by these tools. Forced fix downgrades Astro to 5, monitor compatible releases.
- [ ] GitHub only until LinkedIn confirmed. No approved résumé PDFs or email supplied. Recommend live assistive technology review before launch.

Reproduce with npm ci, npm run build and npm run preview. Only publish dist.
