# VPS deployment with a custom domain

The site is a static Astro build. GitHub Pages remains the default origin, but the
same `dist/` can be served from a VPS under any root domain. The origin is a build
input, not a runtime setting.

## Build inputs

- `SITE_URL`: canonical origin for a custom domain, for example
  `https://acanovas.dev`. It drives canonical and `hreflang` URLs, the sitemap,
  `robots.txt`, `llms.txt`, JSON-LD, Open Graph and `.well-known/security.txt`.
- `PUBLIC_SITE_REVISION`: commit SHA exposed by `/build-info.json` for smoke tests.
- Without `SITE_URL`, the build falls back to `https://angelcanovas.github.io`.

```bash
SITE_URL=https://example.com \
PUBLIC_SITE_REVISION="$(git rev-parse HEAD)" \
npm ci && npm run build
```

PDFs and ATS text files are static and contain no site origin, so a domain change
does not require regenerating them. They are canonical files owned by the site
owner; do not regenerate them as part of a deployment.

Verify the artifact before uploading:

```bash
grep -R "https://angelcanovas.github.io" dist --exclude='*.pdf' || true
```

The command must return no matches when `SITE_URL` is set. The GitHub repository
name may still appear in project and security links; that is not a site origin.
Also check
`dist/sitemap.xml`, `dist/robots.txt`, `dist/llms.txt`,
`dist/.well-known/security.txt` and `dist/build-info.json`.

## Release layout

Keep releases additive and switch a symlink atomically:

```text
/srv/angel-canovas/releases/<sha>/   # contents of dist/
/srv/angel-canovas/current -> releases/<sha>
```

Upload into a new release directory, then replace `current` with `ln -sfn`. Keep
the previous release for rollback. Never rsync directly over the live directory.

## Caddy

Caddy obtains and renews TLS certificates automatically. The site ships its CSP as
a `<meta http-equiv>` tag; do not add a second, conflicting CSP header.

```caddyfile
example.com {
	root * /srv/angel-canovas/current
	encode zstd gzip
	try_files {path} {path}/
	file_server

	handle_errors {
		rewrite * /404.html
		file_server
	}

	header {
		Strict-Transport-Security "max-age=31536000; includeSubDomains"
		X-Content-Type-Options "nosniff"
		Referrer-Policy "strict-origin-when-cross-origin"
		Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
		X-Frame-Options "DENY"
		Cache-Control "no-cache"
	}

	@hashed path /_astro/*
	header @hashed Cache-Control "public, max-age=31536000, immutable"

	@static path *.pdf *.png *.jpg *.jpeg *.webp *.ico *.woff2
	header @static Cache-Control "public, max-age=604800"
}

www.example.com {
	redir https://example.com{uri} permanent
}
```

Serve HTTP only to redirect to HTTPS; Caddy does this by default. Open ports 80
and 443 in the VPS firewall. Point the apex and `www` DNS records at the VPS
before starting Caddy, and choose one canonical host in `SITE_URL`.

## CI deployment

Keep the validated Pages artifact until the DNS cutover. For a VPS deploy, add a
job that depends on `verify`, `security` and `codeql`, uploads `dist` as a
workflow artifact, then uses SSH/rsync:

1. Upload `dist` to `releases/${{ github.sha }}/`.
2. Switch `current` to the new release.
3. Request `/build-info.json` and compare its `revision` with the commit SHA.
4. Roll back the symlink if the health check fails.

Store `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY` and `VPS_KNOWN_HOSTS` as environment
secrets; never commit them. Pin third-party actions to immutable SHAs.

## Cutover checklist

- [ ] Domain and DNS records point at the VPS; TLS certificate issued.
- [ ] `SITE_URL` set for the release build; no old origin in `dist`.
- [ ] Canonical, `hreflang`, sitemap, robots, `llms.txt`, security.txt and
      JSON-LD inspected over HTTPS.
- [ ] Home, `/cv/`, `/cv/es/`, `/cv/fr/`, the three PDFs, the three ATS files and
      `/build-info.json` return 200 with the expected content types.
- [ ] Missing paths return a real 404 status and the styled error page.
- [ ] `security.txt` `Expires` is still in the future (currently 2027-09-18).
- [ ] Previous release and GitHub Pages remain available until smoke tests pass.
- [ ] External profiles and the repository documentation point at the new domain.
