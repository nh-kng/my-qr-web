import QRCode from 'qrcode';

export type Design = { foreground: string; background: string; rounding: number; corners: number; logo: string; logoSize: number };

export function renderQR(text: string, design: Design): string {
  const qr = QRCode.create(text, { errorCorrectionLevel: 'H' });
  const size = qr.modules.size;
  const total = size + 8;
  const { foreground, background, rounding, corners, logo, logoSize } = design;
  const shapes: string[] = [];
  const rect = (x: number, y: number, width: number, radius: number, fill: string) => `<rect x="${x}" y="${y}" width="${width}" height="${width}" rx="${radius}" fill="${fill}"/>`;
  const finders = [[0, 0], [size - 7, 0], [0, size - 7]];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (finders.some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7)) continue;
      if (qr.modules.get(y, x)) shapes.push(rect(x + 4, y + 4, 1, qr.modules.isReserved(y, x) ? 0 : rounding / 200, foreground));
    }
  }
  for (const [x, y] of finders) {
    const radius = corners / 100 * 2.5;
    shapes.push(rect(x + 4, y + 4, 7, radius, foreground));
    shapes.push(rect(x + 5, y + 5, 5, Math.max(0, radius - 0.7), background));
    shapes.push(rect(x + 6, y + 6, 3, corners / 100, foreground));
  }
  if (logo) {
    const width = size * logoSize / 100;
    const padding = 0.7;
    const x = (total - width) / 2;
    shapes.push(rect(x - padding, x - padding, width + padding * 2, 0.7, background));
    shapes.push(`<image href="${logo}" x="${x}" y="${x}" width="${width}" height="${width}" preserveAspectRatio="xMidYMid meet"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 ${total} ${total}">${rect(0, 0, total, 0, background)}${shapes.join('')}</svg>`;
}

export function luminance(hex: string): number {
    const channels = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(n => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4);
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

export function contrastRatio(a: string, b: string): number {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

export async function downloadQR(svg: string, format: 'png' | 'svg', size: number) {
  const source = new Blob([svg.replace('width="1024" height="1024"', `width="${size}" height="${size}"`)], { type: 'image/svg+xml;charset=utf-8' });
  let output = source;
  if (format === 'png') {
    const url = URL.createObjectURL(source);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = size;
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Image export is unavailable in this browser.');
      context.drawImage(image, 0, 0, size, size);
      output = await new Promise<Blob>((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Could not export image.')), 'image/png'));
    } finally { URL.revokeObjectURL(url); }
  }
  const url = URL.createObjectURL(output);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `qr-studio-${size}.${format}`;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
