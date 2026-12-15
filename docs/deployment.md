# Docker deployment and GHCR publishing

## Published image

The public image is `ghcr.io/nh-kng/my-qr-web`. The publishing workflow currently builds `linux/amd64` only; ARM hosts require emulation or a local build for their architecture.

```sh
docker pull ghcr.io/nh-kng/my-qr-web:latest
docker run --rm --name qr-studio -p 127.0.0.1:8080:8080 ghcr.io/nh-kng/my-qr-web:latest
```

Open [localhost:8080](http://localhost:8080). These commands bind the app to localhost. The standalone command does not apply the additional hardening settings in `compose.yaml`.

`latest` is mutable and follows the default branch. Use a commit tag such as `sha-6c48fcc` or pin a digest for reproducible deployments. No semantic-version release tag has been published yet.

## Local builds

From the repository root:

```sh
docker compose up --build -d
docker compose ps
docker compose logs --tail=50
```

Change the host port with `PORT=8090 docker compose up --build -d`. Stop the deployment with `docker compose down`. The Compose file builds from the local checkout; it does not pull the published GHCR image.

The Dockerfile uses `npm ci` and `npm run build` in a Node 22 Alpine stage, then copies `dist/` into an unprivileged Nginx image listening on port 8080. Source files, Node.js, and development dependencies are not copied into the final runtime image.

## Runtime configuration

Compose binds port 8080 to `127.0.0.1`, enables a read-only filesystem, mounts `/tmp` as temporary storage, drops Linux capabilities, and sets `no-new-privileges`. No persistent volume or database is required.

Nginx serves the app, falls back to `index.html` for application paths, and applies security headers. Hashed assets under `/assets/` receive a one-year immutable cache policy. The Content Security Policy permits local application assets, data/blob images, and the Google Fonts stylesheet and font hosts. The font has a system fallback.

For public access, place an HTTPS reverse proxy in front of the app and deliberately configure its network binding. Do not expose the Vite development or preview server as the production service.

## Publishing workflow

[Publish container image](../.github/workflows/publish-image.yaml) runs for pushes to `main`, tags matching `v*`, and manual dispatch. It checks out source, configures Docker Buildx, authenticates to GHCR using `GITHUB_TOKEN`, generates metadata, and builds and pushes the image. Actions are pinned to full commit SHAs.

The publishing job uses `contents: read` and `packages: write`. No personal access token is stored in repository files or required by the workflow. OCI metadata links images to the source repository and commit. The workflow runs a production build, not an automated test suite.

| Trigger | Image tags |
| --- | --- |
| Push to default branch | `latest` and `sha-<short commit>` |
| Valid SemVer tag such as `v1.0.0` | `1.0.0`, `1.0`, and `sha-<short commit>` |
| Manual dispatch | Tags determined by the selected ref; the default branch includes `latest`. |

The workflow does not create Git tags, update package versions, generate changelog entries, or create GitHub releases. Review [release conventions](../CONTRIBUTING.md#releases) before publishing a version tag. Use valid SemVer tags; the `v*` trigger alone does not validate a release version.

GitHub normally creates new container packages as private. The project's existing image was verified to allow anonymous pulls when first published. When forking or publishing under another owner, review that package's visibility and repository access settings separately.

## Troubleshooting

- If the host port is busy, choose another `PORT` for Compose or change the host side of the `docker run` port mapping.
- If an ARM host reports an unsupported image platform, build locally or use `--platform linux/amd64` on a Docker installation that supports emulation.
- If GHCR denies a pull from a fork or another package, check its package visibility and your access. Do not commit registry credentials.
- If the interface font is unavailable offline, the app uses system fonts; QR generation still runs locally.
- If a style change is absent after a local build, rebuild and recreate the container, then reload the page. A running container does not watch source files.
