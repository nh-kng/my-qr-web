# Using QR Studio

## Content

Choose **Website URL** and enter a complete `https://` or `http://` address, or choose **Plain text** and enter your message. The preview updates as you type. A missing URL scheme produces a warning; it does not stop text from being encoded. Empty input disables downloads, and content that exceeds the encoder's capacity produces an error.

QR Studio creates static QR codes. An exported file always contains the original encoded content; changing its destination requires generating a new file. There is no hosted redirect, scan analytics, expiration service, or dynamic QR management.

## Colors and rounding

Choose a palette or edit **QR color** and **Background** using a color picker or a full six-digit hex value such as `#263529`. Invalid hex edits revert to the current color when the field loses focus.

**Dot roundness** adjusts data-module rounding, from square modules to round dots. **Corner roundness** adjusts the three large finder patterns independently. Other reserved functional modules remain square. **Reset style** restores the default colors and rounding and removes the center image; it keeps the current content and export selection.

Use dark modules on a light background. The app warns about low contrast and inverted colors, but a passing warning check is not evidence that every scanner can read the result.

## Center images

Click the upload area or drag an image onto it. PNG, JPEG, and WebP files are accepted up to 5 MiB (5,242,880 bytes; labeled 5 MB in the interface). The browser converts the image to a single PNG and scales it down to at most 512 pixels on its longest side. SVG and GIF uploads are not accepted, and animation is not preserved.

The image-size slider ranges from 12% to 24% of the QR symbol width. A small background padding separates the image from surrounding modules. Replace or remove the image using the controls beside its preview. The image is embedded in the SVG export rather than linked to an external file.

The generated [QR Studio logo](../public/brand/qr-studio-logo.png) is a decorative brand mark, not a scannable QR code. You can use an appropriate image in the center of a code, but avoid details that become unreadable at the final display or print size.

## Export

Choose **PNG image** or **SVG vector**, select 512, 1024, 2048, or 4096 pixels per side, and click **Download QR code**. PNG is rasterized at the selected size. SVG retains scalable shapes, and its selected document dimensions do not limit vector scaling. Both formats include the background color and any uploaded center image.

The encoder uses high error correction (`H`), and the renderer leaves a four-module quiet zone around the symbol. Do not crop this margin. Error correction does not guarantee that a large logo or aggressive styling will scan.

Before sharing or printing, scan the exported file on the devices and at the physical size you intend to use. Long content produces denser codes, which may need larger output or a simpler style. Unicode content is encoded as UTF-8; interpretation may vary on older scanners.

## Privacy

QR content and center images stay in the current browser session. They are not sent to an application backend or persisted in browser storage. Reloading the page restores the defaults. The app requests its font from Google Fonts; if that request is unavailable, system fonts are used.

An exported image contains the encoded text or URL and any embedded center image. Sharing the file shares that information. Following a QR destination is a separate action that can contact the destination website.
