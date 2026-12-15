# QR Studio

<img src="public/brand/qr-studio-logo.png" alt="QR Studio logo" width="96" />

A browser-only QR generator with live preview, custom colors, continuous dot and finder-corner rounding, center image uploads, and PNG/SVG downloads. Built with React, TypeScript, Vite, and the `qrcode` encoder.

## Run with Docker

```sh
docker compose up --build -d
```

Open [localhost:8080](http://localhost:8080). Override the host port with `PORT=8090 docker compose up --build -d`. Stop with `docker compose down`.

The multi-stage build serves static assets with an unprivileged Nginx process. Compose binds to localhost, drops capabilities, uses a read-only filesystem with temporary storage, and prevents privilege escalation. No database or backend is needed. Use a TLS reverse proxy if exposing the app publicly.

## Local development

Requires Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

`npm run build` checks TypeScript and generates production assets in `dist/`.

## GitHub Container Registry

The [publishing workflow](.github/workflows/publish-image.yaml) builds and pushes a Linux AMD64 image to `ghcr.io/<repository-owner>/my-qr-web` on pushes to `main`, version tags, or manual dispatch. It uses the repository's automatic `GITHUB_TOKEN` with `contents: read` and `packages: write`; no personal token is stored in the repository. All actions are pinned to commit SHAs.

The default branch publishes `latest` and a `sha-<commit>` tag. A version tag such as `v1.0.0` also publishes `1.0.0` and `1.0`. OCI metadata associates each image with the source repository and commit.

```sh
docker run --rm -p 127.0.0.1:8080:8080 ghcr.io/<repository-owner>/my-qr-web:latest
```

GitHub creates new container packages as private by default. Public anonymous pulls require changing the package visibility to public in its GitHub package settings.

## QR behavior

- Content is encoded locally with high (H) error correction. URLs should include `https://` or `http://`; plain text and Unicode are supported.
- The SVG renderer reserves an exact four-module quiet zone. Export resolution never changes the encoded content.
- Dot and finder-corner radius are adjustable continuously. Other reserved functional modules remain square to preserve their structure.
- PNG, JPEG, and WebP uploads are limited to 5 MB, normalized to a local PNG of at most 512 pixels per side, and embedded in the exported SVG. Logos are limited to 12–24% of the symbol width, plus a small background padding.
- Dark modules on a light background are recommended; the interface flags low contrast and inverted colors. Contrast checks are guidance, not scan certification. Logo placement and decorative styling can impair scanning. Scan the final exported code with target devices before printing or sharing it.
- Links, text, and uploaded images are never sent to a server or saved in browser storage. Google Fonts loads the interface font; system fonts are the fallback.

## References

- [node-qrcode API and encoding](https://github.com/soldair/node-qrcode)
- [DENSO WAVE: four-module quiet zone](https://www.qrcode.com/en/howto/code.html)
- [DENSO WAVE: error correction](https://www.qrcode.com/en/about/error_correction.html)
- [DENSO WAVE: scanning problems](https://www.qrcode.com/en/howto/trouble.html)
- [Docker multi-stage builds](https://docs.docker.com/build/building/multi-stage/)
- [Unprivileged Nginx image](https://github.com/nginx/docker-nginx-unprivileged)

Browser testing was explicitly authorized and completed against the Docker deployment on 2026-12-15. All 11 functional and responsive checks passed; see [browser test results](BROWSER_TEST_RESULTS.md). No unit test suites were run.
