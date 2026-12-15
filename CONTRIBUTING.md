# Contributing to QR Studio

Bug reports, documentation improvements, and focused code changes are welcome. Check [existing issues](https://github.com/nh-kng/my-qr-web/issues) and pull requests before starting. For a larger feature or behavior change, open an issue describing the problem and proposed approach first.

## Development setup

Fork the repository if you do not have write access, clone your fork, and create a branch for your change. Install Node.js 22.12 or newer in the Node 22 release line, then run:

```sh
npm ci
npm run dev
```

Use `feat/short-description`, `fix/short-description`, or `docs/short-description` as branch names. See [development](docs/development.md) for the project structure and [validation](docs/testing.md) for the current checks.

## Scope and style

- Keep each pull request focused on one problem and preserve unrelated changes.
- Follow the existing React and TypeScript patterns; keep the QR renderer separate from interface behavior.
- Label form controls, preserve keyboard access, and account for narrow screens and reduced-motion preferences.
- Keep QR content and uploaded images local. Explain any proposed network request or persistence change before adding it.
- Preserve the four-module quiet zone and document any change affecting functional QR modules, error correction, center images, or scanning.
- Write Markdown paragraphs and each list item's prose on one source line. Keep blank lines and structural newlines between blocks.
- Update the relevant documentation and the `Unreleased` section of [CHANGELOG.md](CHANGELOG.md) when user-visible behavior changes.

## Conventional Commits

Use [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) for new commit messages and pull request titles:

```text
<type>[optional scope][optional !]: <description>

[optional body]

[optional footer(s)]
```

Examples:

```text
feat(qr): add a new color palette
fix(export): preserve the center image in SVG downloads
docs: explain container image tags
feat(qr)!: change the default error correction policy
```

Use `feat` for a feature, `fix` for a bug fix, and `docs` for documentation. Other useful types are `refactor`, `perf`, `test`, `build`, `ci`, `chore`, and `revert`. Scopes such as `qr`, `editor`, `export`, `docker`, and `docs` are optional. Mark a breaking change with `!` or a `BREAKING CHANGE:` footer that explains the required migration. These conventions apply to new contributions; existing historical commits are not rewritten.

Conventional Commits guides versioning but does not itself generate a release or changelog. This repository has no commit-message enforcement, automatic version bumping, or release-generation tooling.

## Validation

Describe the checks you actually performed and any checks you could not perform. The repository currently has no automated test suite, `npm test` script, or lint script. `npm run build` checks TypeScript and bundling; it does not validate runtime behavior or QR decoding.

For changes to the editor or exports, include evidence for the affected browser workflow and responsive layout when browser testing is authorized in your environment. Do not add real credentials, private links, personal images, or generated export files as test fixtures. For QR rendering changes, report whether the exported code was decoded by a scanner and which settings were used. Do not claim a historical check as a new test run.

## Pull requests

Explain the problem, resulting behavior, and validation. Link the relevant issue if one exists. Include screenshots for visible changes and describe any compatibility or migration impact. Keep dependency and lockfile changes related to the task.

## Releases

Follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html) for version tags: fixes increment the patch version, backward-compatible features increment the minor version, and breaking changes increment the major version. Before a release, update the package and lockfile versions together, move the relevant changelog entries into a dated version section, and tag the reviewed commit as `vX.Y.Z`.

The existing workflow publishes container images on `main`, `v*` tags, and manual dispatch. A tag does not create a GitHub release automatically. See [deployment](docs/deployment.md) for image tags and publishing permissions.
