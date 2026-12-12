# Nicole McCormack

Static Astro portfolio at the domain root. Use Node 24 and npm ci, then npm run dev. For production review run npm run check, npm test, npm run build and npm run preview. To repeat browser checks, serve dist at 127.0.0.1:3000 and run node tests/browser.mjs with CHROME set to a Chromium executable.

Edit the shared copy in src/content.ts and page-specific text in src/pages. Keep the project and experience order stable when editing indexed references in skills and résumé. Check the five print views after changes. Only dist belongs in Pages. Public assets include local Lucide icons (ISC and MIT notices in public/lucide.txt), Inter and Source Serif 4 (OFL notices in public/inter.txt and public/serif.txt). Keep the signature and original assets with this portfolio.

Pages currently serves main directly. Before any approved merge, switch Pages to GitHub Actions with owner approval so the repository root is never served as the redesigned site. Deployment requires manual dispatch on main with deploy enabled. See IMPLEMENTATION_STATUS.md and BACKLOG.md.
