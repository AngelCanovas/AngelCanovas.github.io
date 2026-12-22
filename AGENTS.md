# AGENTS.md — AngelCanovas.github.io

Static trilingual (EN/ES/FR) Astro CV hosted at https://angelcanovas.github.io/.
Use `main`, independent Git history and a publication identity. Inspect `git status`,
`git log --oneline -10` and `git diff` before starting. Pushing to `main` publishes the
site, so propose changes through a pull request. When asked to commit, commit logical changes
with Conventional Commits after running check, lint, format:check, test, build,
test:e2e, both Lighthouse budgets and npm audit. Do not publish without authorization.
Run `node scripts/check-report-privacy.mjs` after E2E and
`node --test scripts/serve-dist.test.mjs` as CI does.

Source content is `src/data/site.ts`; preserve visible EN/ES/FR content, DOM contracts,
design, CSP and accessibility. Canonical PDFs in `public/cv/` must never be edited
or regenerated without the owner's explicit request. Do not add omitted personal
data or unpublished articles. Keep disabled notes empty with matching locale types.

Use `withBase()` for internal paths and `absoluteUrl()` for canonical URLs. Keep
the `/` root mount consistent in tools, browser tests, feeds, downloads, sprite
and language routing. Preserve bot/history redirect guards and query/hash.

Portfolio pages open in the dark theme by default, ignoring the system
preference; the toggle stores an explicit light or dark choice. The online CV
(`/cv/`, `/cv/es/`, `/cv/fr/`) always keeps its light tokens for reading and print.

Never weaken CSP or inline-code build guards. Use classes/data attributes and the
CSSOM; keep same-origin fonts/icons, semantic headings, contrast tokens and focus.
Retain `vendor/` forks, licenses, hashes, root file dependencies, overrides and install-links.
See docs/dependency-security.md before changing them; npm audit does not scan forks.

Build before browser tests. Linux compares references with lockfile Chromium and
`e2e/fontconfig.conf`. Keep `threshold: 0` and the existing per-assertion differing-pixel
allowances (at least 1500px in the visual suite; 200px in the style suite except noir at
25000), detailed in docs/verification.md; do not raise them to make a failure pass. Windows captures review images without comparing Linux references.
Update reference images only for an authorized visual change and review each diff. Disable Playwright Git metadata capture.
Never commit or upload QA reports/traces, caches, secrets or build output as source.
Pages publishes only the tested dist from this repository, with minimal token/OIDC
permissions and no cross-repository checkout. See docs/deployment.md.
