# Browser test results

Tested on 2026-12-15 against the running Docker deployment at http://localhost:8080 using the Chromium-based in-app browser. The user explicitly authorized browser tests for this task. All 11 checks passed, and no browser console warnings or errors were recorded.

| Check | Result | Evidence |
| --- | --- | --- |
| URL updates live QR | Pass | Changing the URL changed the preview SVG source. |
| Palette and radius controls | Pass | Ocean palette changed the SVG fill; dot roundness 0 produced square data modules, and corner roundness 100 produced a finder radius of 2.5 modules. |
| Low contrast warning | Pass | Matching foreground and background colors displayed the contrast warning. |
| Empty content | Pass | Empty input disabled the download control and displayed an explanatory message. |
| Unicode text | Pass | Vietnamese text, an emoji, and punctuation generated a QR preview in plain-text mode. |
| Center image upload | Pass | The provided PNG uploaded through the file chooser, showed an image preview, and enabled the image-size slider. |
| PNG export with image | Pass | A PNG downloaded successfully at 2048 × 2048 pixels with the image-size control set to 24%. |
| SVG export with image | Pass | An SVG downloaded successfully; XML inspection confirmed 2048 × 2048 dimensions and an embedded PNG data URL. |
| Remove image | Pass | Removing the image cleared its preview and restored the upload control. |
| Mobile at 390px | Pass | The editor and preview stacked; the QR image loaded, and document width matched viewport width. |
| Other responsive widths | Pass | At 320, 768, 1024, and 1440px, the QR image loaded and document width matched viewport width. |

Desktop and mobile screenshots were inspected during the session. The temporary viewport override was reset after testing. No application code fixes were needed.

Downloaded artifacts were saved locally as `qr-studio-2048.png` and `qr-studio-2048.svg`; they are excluded from this repository.

These checks validate UI behavior, exports, and responsive overflow. They do not establish scanner compatibility; physical-device scanning and printed-code validation were not performed. Drag-and-drop uploads, JPEG/WebP uploads, file-size rejection, and content-capacity limits were not exercised in this session.
