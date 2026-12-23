# Dependency security patches

Two minimal local third-party forks retain upstream licenses and source hashes in
`vendor/provenance.json`, with root `file:` dependencies, an npm `overrides`
entry and `.npmrc`'s `install-links=true`. The lockfile deduplicates them for
their actual consumers, including Astro's transitive `http-cache-semantics`
dependency.

- **braces 3.0.3**, MIT: GHSA-vfj7-8cjw-p6xm. The parser and recursive AST walkers
  enforce depth 128, including caller-supplied ASTs and parentheses, before stack
  exhaustion. Normal patterns retain their behavior.
- **http-cache-semantics 4.3.0**, BSD-2-Clause: GHSA-ch52-4w7c-c8xp. Stale reuse
  respects private/shared caching, no-store/no-cache, Vary, cookies and mandatory
  revalidation before accepting max-stale, stale-while-revalidate or stale-if-error.
  The advisory was later withdrawn, but upstream 4.3.0 still lacks these checks and
  the linear tokenization below, so the fork remains as defense in depth. Its
  version now matches Astro 7.4.x's `^4.3.0` range, so the lockfile deduplicates
  Astro onto the patched fork instead of nesting the registry copy.

`src/lib/dependency-security.test.ts` covers deep ASTs/patterns, shared privacy,
cookies, revalidation, ordinary expansion and cache serialization. Upstream files
keep their formatting so local patches can be compared with the recorded hashes.

`npm audit` does not examine local fork code. The patches remain maintained here
until an upstream replacement is verified compatible: update only that dependency,
repeat the security regressions and all quality/visual gates, then remove the fork
and update provenance/notices. An advisory disappearing is insufficient evidence.

## Header-processing hardening

The cache fork also replaces the upstream Connection and Vary whitespace-splitting
regexps with comma splitting followed by per-field trimming. Processing stays
linear even when a header contains a long whitespace run without commas.
Connection field names are normalized before removing nominated headers.
This resolves the expression flagged by CodeQL's `js/polynomial-redos` rule
without suppressing the alert or changing the stale-cache confidentiality patch.

Regressions cover normal header semantics, a 250,000-character adversarial input
in an isolated process with a timeout, and all recorded source/license hashes.
The installed fork is version 4.3.0; its upstream base is 4.3.0. The original
upstream hashes and licenses remain intact; only the patched source hash changes.
The rebase keeps upstream 4.3.0's response status and Vary semantics, then adds
the stale-reuse guard and the linear tokenization above.

## Registry overrides for Astro's SVG optimizer

svgo 4.1.0 (through Astro) pins `css-select@^6` and `css-what@^7`, whose chain
(including `domutils@3`) carries published advisories with no compatible 3.x/7.x
fix. `package.json` overrides them to `css-select@^7` and `css-what@^8.1`, which
brings `domutils@^4.1`. Drop both overrides once svgo ships these ranges.
