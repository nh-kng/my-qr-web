# Development and architecture

## Requirements and commands

Use Node.js 22.12 or newer in the Node 22 release line and npm. Install the locked dependencies with `npm ci`, start development with `npm run dev`, and generate production assets with `npm run build`.

The development and preview scripts bind to `0.0.0.0`. Keep them on a trusted network. `npm run preview` serves an existing `dist/` directory for local review; production uses Nginx or another static web server.

No runtime environment variables, database, application API, or authentication provider are required. `PORT` is a Docker Compose host-port override, not an application setting.

## Source layout

| Path | Responsibility |
| --- | --- |
| `src/main.tsx` | React interface, editor state, validation messages, local image upload, and download controls. |
| `src/qr.ts` | QR encoding, SVG construction, luminance and contrast calculations, and SVG/PNG download helpers. |
| `src/styles.css` | Interface styling, responsive breakpoints, focus states, and reduced-motion behavior. |
| `public/` | Static favicon and brand assets copied into the production output. |
| `index.html` | Application entry point and document metadata. |
| `vite.config.ts` | Vite and React build configuration. |
| `nginx.conf` | Static serving, response headers, and asset caching. |
| `Dockerfile` | Node build stage followed by the unprivileged Nginx runtime. |
| `compose.yaml` | Local container build, networking, and runtime restrictions. |
| `.github/workflows/publish-image.yaml` | GitHub Actions build and GHCR publishing. |

## QR rendering flow

1. React holds the content, colors, rounding values, center image, and export settings in memory.
2. `qrcode.create` encodes the content with error correction `H` and returns the module matrix.
3. `renderQR` constructs an SVG with a view box eight modules wider than the symbol, leaving four modules on every side.
4. Data modules receive the selected rounding; the three finder patterns are rendered separately, and other reserved functional modules remain square.
5. A center image, when present, is placed over a background patch in the middle of the symbol.
6. The preview displays the SVG through a local data URL. SVG downloads use a Blob; PNG downloads decode the SVG into an image and draw it to a canvas before export.

Uploaded files are decoded from local object URLs, scaled down in a canvas, and stored in React state as PNG data URLs. Temporary object URLs are revoked after use. The app does not implement persistent storage or a backend upload endpoint.

## Boundaries

Color warnings use relative luminance and a 4.5:1 contrast threshold as guidance. They do not decode the QR image. Image overlays and stylized finder patterns may reduce scanner compatibility even when contrast is high.

Keep encoding and rendering changes in `src/qr.ts` where practical. Keep user-facing labels and validation in the interface. Do not replace the QR encoder with a decorative pattern, remove the quiet zone, or claim scanner compatibility without decoding the exported output.

There is currently no test framework, lint configuration, or automated release-generation tool. See [validation](testing.md) for the checks that exist and [contributing](../CONTRIBUTING.md) for change conventions.
