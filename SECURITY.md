# Security

## Reporting a vulnerability

Please do not include vulnerability details, exploit instructions, private QR contents, tokens, or personal images in public issues.

If the repository's [Security tab](https://github.com/nh-kng/my-qr-web/security) offers **Report a vulnerability**, use that private reporting flow. If it is unavailable, open an issue titled **Request for private security contact** without technical details so the maintainer can arrange a private channel. No dedicated security email address or response-time guarantee is published.

Include the affected commit or image digest, browser and operating system, reproduction steps, expected impact, and a minimal example using non-sensitive content once a private channel is established.

## Scope and limitations

Reports against the current `main` branch or its published image are easiest to reproduce. There are no tagged releases or published long-term support commitments yet.

QR Studio processes QR content and uploaded images in the browser. Exported files contain the encoded content and any embedded image; treat them according to the sensitivity of that content. A QR code can point to an unsafe destination, and the app does not inspect or certify destination websites.

The provided Compose configuration binds to localhost. For public deployment, use HTTPS through a reverse proxy, keep dependencies and base images current, and review network exposure. A standalone `docker run` command does not automatically inherit Compose's read-only filesystem, temporary filesystem, or dropped capabilities. See [deployment](docs/deployment.md).
