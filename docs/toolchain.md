# Maintained toolchain

Use Node 24.21.0 (active LTS), recorded in `.nvmrc`, with `npm ci`. CI uses that
exact runtime and bundled npm; `@types/node` stays on its major so type checks do not permit APIs
absent from the supported runtime. No global Node installation is required by
the project.

npm's install-script policy permits only the reviewed, version-pinned esbuild
bootstrap. Revisit that approval when esbuild changes; leave unrelated dependency
hooks blocked.

Direct registry packages and GitHub Actions are reviewed against their current
stable releases. Actions remain pinned to immutable commit SHAs and run with
minimal job permissions. Local security forks keep their `file:` dependencies,
licenses, provenance and behavior tests; registry versions alone cannot replace
those patches.

## Compatibility boundaries

TypeScript 6.0.3 is the newest supported compiler for this toolchain. The current
[`@astrojs/check` manifest](https://github.com/withastro/astro/tree/main/packages/language-tools/astro-check)
accepts TypeScript 5 or 6, and
[typescript-eslint supports versions below 6.1](https://typescript-eslint.io/users/dependency-versions/).
TypeScript 7.0.2 fails clean installation because those peer requirements do not
overlap. Do not use `--force` or `--legacy-peer-deps` to bypass that boundary.
The dependency bot temporarily excludes incompatible TypeScript releases and
Node-type major bumps; review these exclusions when upstream support or the
runtime major changes. Dependabot _npm patch_ updates auto-merge once every
required check passes (`.github/workflows/dependabot-auto-merge.yml`, backed
by the repository's auto-merge setting); minor, major and GitHub Actions
updates are always reviewed and merged manually. A merge made with
`GITHUB_TOKEN` does not itself trigger the `main` CI/deploy run, so an
auto-merged patch reaches production at the next human push.

Astro 7.4.14 is the current stable release. Its `http-cache-semantics ^4.3.0`
dependency is satisfied by the vendored 4.3.0 fork through the root `overrides`
entry, so npm installs no nested registry copy; the dependency-security tests
resolve the fork through `astro/config`.

Lighthouse 13.7.0 and chrome-launcher 1.2.3 are exact development dependencies.
The budget commands use their local public APIs through `scripts/lighthouse.mjs`,
not an untracked `npx` download of Lighthouse CI. The two existing configuration
files remain the source of device settings, URLs, run counts and budgets; see
[verification](verification.md#lighthouse-budgets) for aggregation and reports.
Changing the measurement engine can change scores without changing the site.

Playwright and its browser version follow the lockfile. Update the browser and
review visual changes together; never relax screenshot thresholds to make a
dependency update pass.
