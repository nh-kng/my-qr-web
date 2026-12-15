# Validation

## Available checks

The project currently has no automated test suite, test runner configuration, `npm test` command, or lint command. `npm run build` runs TypeScript checking and the Vite production build. A successful build does not establish runtime behavior, accessibility compliance, or scanner compatibility.

When running checks, follow the instructions and permissions applicable to your environment. Record the exact checks executed and distinguish build validation, manual browser checks, and physical scanner checks.

## Browser checklist

When browser testing is authorized, use non-sensitive content and an image you may share. Check the affected behavior, then record the browser, operating system, viewport sizes, commit, and limitations.

1. Change a URL and confirm the preview updates. Check the URL-scheme warning and empty-input download state.
2. Switch to plain text and enter Unicode content.
3. Change palettes and hex colors, including a low-contrast pair. Adjust both rounding sliders and reset the style.
4. Upload, replace, resize, and remove a center image. Check unsupported formats and oversized files if upload validation changed.
5. Export PNG and SVG with and without a center image. Verify output dimensions, embedded images, and the actual downloaded files.
6. Review keyboard focus, labels, and reduced-motion behavior for affected controls.
7. Review narrow, tablet, and desktop layouts for overflow and overlapping controls. Previously exercised widths were 320, 390, 768, 1024, and 1440 pixels.
8. Inspect browser errors and warnings, and check that preview images loaded.

## Scanner checks

For QR-rendering changes, decode the actual exported file with target scanner devices. Check the exact content and preserve the quiet zone. For printing, test the final physical size, medium, colors, and center image. UI previews, contrast calculations, successful downloads, and error correction do not substitute for decoding.

## Historical results

The [browser report from 2026-12-15](../BROWSER_TEST_RESULTS.md) records 11 passing functional and responsive checks performed against the Docker deployment. The report lists what was not tested, including physical scanning. It is a historical record, not an automated regression suite or a guarantee for later commits.

The public GHCR publishing workflow also runs the production build. Its status is available in [GitHub Actions](https://github.com/nh-kng/my-qr-web/actions/workflows/publish-image.yaml).
