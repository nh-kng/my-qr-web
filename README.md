# QR Studio

<img src="public/brand/qr-studio-logo.png" alt="QR Studio logo" width="96" />

[![Publish container image](https://github.com/nh-kng/my-qr-web/actions/workflows/publish-image.yaml/badge.svg)](https://github.com/nh-kng/my-qr-web/actions/workflows/publish-image.yaml)
[![Conventional Commits](https://img.shields.io/badge/Conventional_Commits-1.0.0-f2f6fc?logo=conventionalcommits)](https://www.conventionalcommits.org/en/v1.0.0/)

Create a custom QR code in your browser: choose colors, round the dots and corners, add a center image, and download PNG or SVG. QR Studio is a static React and TypeScript app; it needs no account, database, or application backend.

## Features

- Live previews for website URLs and plain text, including Unicode.
- Color palettes, custom hex colors, and separate continuous controls for dot and finder-corner rounding.
- Center images in PNG, JPEG, or WebP, with adjustable size and removal.
- PNG and SVG exports at 512, 1024, 2048, or 4096 pixels per side.
- High error correction, a four-module quiet zone, and low-contrast warnings.
- Local QR generation without uploading your text, URLs, or images.

## Quick start

### Published container

Requires Docker. The published image targets `linux/amd64`; ARM hosts need compatible emulation or a native local build.

```sh
docker run --rm --name qr-studio -p 127.0.0.1:8080:8080 ghcr.io/nh-kng/my-qr-web:latest
```

Open [localhost:8080](http://localhost:8080). The image is publicly pullable. Use a `sha-<commit>` tag or image digest when you need a fixed version; `latest` follows the default branch.

### Build locally with Docker Compose

Requires Git, Docker, and the Docker Compose plugin.

```sh
git clone https://github.com/nh-kng/my-qr-web.git
cd my-qr-web
docker compose up --build -d
```

Open [localhost:8080](http://localhost:8080). To use another host port, run `PORT=8090 docker compose up --build -d`. Stop with `docker compose down`.

### Develop locally

Requires Node.js 22.12 or newer in the Node 22 release line and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, normally [localhost:5173](http://localhost:5173). The development server binds to all interfaces; use it on a trusted network.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Check TypeScript and build static assets in `dist/`. |
| `npm run preview` | Preview the built app locally; not a production server. |

## QR quality and privacy

Use dark QR modules on a light background and scan the exported file before sharing or printing. Decorative styles and center images can reduce readability; the app's warnings do not certify scanner compatibility. See the [usage guide](docs/usage.md) for upload limits and export behavior.

Text, URLs, and uploaded images are processed locally and are not saved in browser storage. The interface font loads from Google Fonts, with system fonts as a fallback. Opening a destination link or sharing an exported file is separate from generating it; the file contains the encoded content and any embedded center image.

## Documentation

- [Documentation index](docs/README.md)
- [Using the QR editor](docs/usage.md)
- [Development and architecture](docs/development.md)
- [Docker deployment and GHCR publishing](docs/deployment.md)
- [Validation and historical browser results](docs/testing.md)
- [Contributing](CONTRIBUTING.md) and [changelog](CHANGELOG.md)
- [Security reporting](SECURITY.md)

## Project status

The app and public container are available from `main`. The package metadata currently declares version `1.0.0`; no Git version tag or GitHub release has been published. Changes remain under `Unreleased` in the changelog until a release is tagged.

## References

- [node-qrcode](https://github.com/soldair/node-qrcode) for QR encoding.
- [DENSO WAVE: four-module quiet zone](https://www.qrcode.com/en/howto/code.html) and [error correction](https://www.qrcode.com/en/about/error_correction.html).
- [Docker multi-stage builds](https://docs.docker.com/build/building/multi-stage/) and [unprivileged Nginx](https://github.com/nginx/docker-nginx-unprivileged).
