import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, Check, ChevronDown, CircleHelp, Download, ImagePlus, Link, LockKeyhole, Palette, QrCode, RotateCcw, ScanLine, ShieldCheck, SlidersHorizontal, Sparkles, Type, Upload, X } from 'lucide-react';
import { contrastRatio, downloadQR, luminance, renderQR, type Design } from './qr';
import './styles.css';

const initial: Design = { foreground: '#263529', background: '#ffffff', rounding: 85, corners: 65, logo: '', logoSize: 20 };
const palettes = [ ['#263529', '#ffffff', 'Forest'], ['#18181b', '#ffffff', 'Ink'], ['#244c82', '#f2f6fc', 'Ocean'], ['#8c3a2b', '#fff7f0', 'Terracotta'], ['#5b6340', '#f9f9ee', 'Olive'] ];

function Range({ label, value, onChange, min = 0, max = 100, left, right }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; left?: string; right?: string }) {
  const id = useId();
  return <div className="range-field"><div className="field-top"><label htmlFor={id}>{label}</label><span className="range-value">{value}%</span></div><input id={id} type="range" min={min} max={max} value={value} style={{ '--progress': `${(value - min) / (max - min) * 100}%` } as React.CSSProperties} onChange={e => onChange(Number(e.target.value))} />{left && <div className="range-endpoints"><span>{left}</span><span>{right}</span></div>}</div>;
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const id = useId();
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);
  return <div className="color-field"><label htmlFor={id}>{label}</label><div className="color-input"><input type="color" aria-label={`Choose ${label.toLowerCase()}`} value={value} onChange={e => { setDraft(e.target.value); onChange(e.target.value); }} /><input id={id} aria-label={`${label} hex code`} value={draft.toUpperCase()} maxLength={7} spellCheck={false} onChange={e => { const v = e.target.value; setDraft(v); if (/^#[0-9a-f]{6}$/i.test(v)) onChange(v); }} onBlur={() => setDraft(value)} /></div></div>;
}

function App() {
  const [content, setContent] = useState('https://example.com');
  const [mode, setMode] = useState<'url' | 'text'>('url');
  const [design, setDesign] = useState<Design>(initial);
  const [format, setFormat] = useState<'png' | 'svg'>('png');
  const [size, setSize] = useState(1024);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [logoName, setLogoName] = useState('');
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const update = <K extends keyof Design>(key: K, value: Design[K]) => { setDesign(d => ({ ...d, [key]: value })); setNotice(''); };
  const result = useMemo(() => {
    if (!content.trim()) return { svg: '', error: 'Enter a URL or some text to create your QR code.' };
    try { return { svg: renderQR(content, design), error: '' }; }
    catch { return { svg: '', error: 'This content is too long. Shorten it to generate a QR code.' }; }
  }, [content, design]);
  const lowContrast = contrastRatio(design.foreground, design.background) < 4.5;
  const inverted = luminance(design.foreground) > luminance(design.background);
  const urlInvalid = mode === 'url' && content.trim() !== '' && (() => { try { return !['https:', 'http:'].includes(new URL(content).protocol); } catch { return true; } })();
  const warning = lowContrast ? 'These colors have low contrast. Use darker dots on a lighter background.' : inverted ? 'Dark dots on a light background work best with most scanners.' : '';

  async function upload(file?: File) {
    if (!file) return;
    setUploadError('');
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) { setUploadError('Choose a PNG, JPG, or WebP image.'); return; }
    if (file.size > 5 * 1024 * 1024) { setUploadError('Choose an image smaller than 5 MB.'); return; }
    const url = URL.createObjectURL(file);
    try {
      const image = new Image(); image.src = url; await image.decode();
      const scale = Math.min(1, 512 / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas'); canvas.width = Math.max(1, Math.round(image.naturalWidth * scale)); canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext('2d'); if (!context) throw new Error();
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      update('logo', canvas.toDataURL('image/png')); setLogoName(file.name);
    } catch { setUploadError('This image could not be opened. Try another image.'); }
    finally { URL.revokeObjectURL(url); if (fileRef.current) fileRef.current.value = ''; }
  }

  async function download() {
    if (!result.svg) return;
    setBusy(true); setNotice('');
    try { await downloadQR(result.svg, format, size); setNotice(`${format.toUpperCase()} downloaded. Scan your code before sharing.`); }
    catch { setNotice('Download failed. Try SVG or another browser.'); }
    finally { setBusy(false); }
  }

  return <>
    <a className="skip-link" href="#content">Skip to QR editor</a>
    <header className="header"><a className="brand" href="/" aria-label="QR Studio home"><span className="brand-icon"><QrCode size={23} strokeWidth={2.4} /></span>qr<span className="brand-light">studio</span><span className="brand-dot">.</span></a><div className="header-right"><span className="local-badge"><span />Made in your browser</span><a className="help-link" href="#tips"><CircleHelp size={17} /> Quick tips</a></div></header>
    <main id="content" className="main">
      <div className="intro"><div className="eyebrow"><span /> A LITTLE CODE. YOUR OWN STYLE.</div><h1>Your QR, your way<span>.</span></h1><p>A QR code that feels like you. Customize it, add your logo, and make it yours.</p></div>
      <div className="workspace">
        <div className="editor">
          <section className="editor-section content-section"><div className="section-heading"><span className="step">01</span><h2>Add your content</h2><Link size={17} /></div><div className="content-tabs" role="group" aria-label="Content type"><button className={mode === 'url' ? 'active' : ''} onClick={() => setMode('url')}><Link size={15} />Website URL</button><button className={mode === 'text' ? 'active' : ''} onClick={() => setMode('text')}><Type size={16} />Plain text</button></div><label className="input-label" htmlFor="qr-content">{mode === 'url' ? 'Where should your QR code go?' : 'What should your QR code say?'}</label>{mode === 'url' ? <div className="url-input"><Link size={17} /><input id="qr-content" type="url" value={content} onChange={e => { setContent(e.target.value); setNotice(''); }} placeholder="https://your-website.com" aria-describedby="content-hint" /></div> : <textarea id="qr-content" value={content} onChange={e => { setContent(e.target.value); setNotice(''); }} placeholder="Write your message…" aria-describedby="content-hint" rows={3} />}<p id="content-hint" className={`field-hint ${urlInvalid ? 'field-warning' : ''}`}>{urlInvalid ? 'Include https:// or http:// so phones recognize your link.' : 'Your code updates as you type. No extra clicks needed.'}</p></section>
          <section className="editor-section"><div className="section-heading"><span className="step">02</span><h2>Make it your own</h2><SlidersHorizontal size={17} /></div><div className="field-top palette-label"><label>Color palette</label><span>Start with a favorite</span></div><div className="palettes">{palettes.map(([foreground, background, name]) => <button key={name} aria-label={`${name} color palette`} title={name} className={`palette ${design.foreground === foreground && design.background === background ? 'selected' : ''}`} onClick={() => { setDesign(d => ({ ...d, foreground, background })); setNotice(''); }}><span style={{ background: foreground }} /><span style={{ background }} />{design.foreground === foreground && design.background === background && <span className="palette-check"><Check size={11} /></span>}</button>)}<span className="palette-custom"><Palette size={15} />Or pick your own</span></div><div className="color-fields"><ColorField label="QR color" value={design.foreground} onChange={v => update('foreground', v)} /><ColorField label="Background" value={design.background} onChange={v => update('background', v)} /></div><div className="divider" /><Range label="Dot roundness" value={design.rounding} onChange={v => update('rounding', v)} left="Square" right="Round" /><Range label="Corner roundness" value={design.corners} onChange={v => update('corners', v)} left="Sharp" right="Rounded" /></section>
          <section className="editor-section logo-section"><div className="section-heading"><span className="step">03</span><h2>Add a center image</h2><span className="optional">Optional</span></div><input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" aria-label="Upload center image" onChange={e => void upload(e.target.files?.[0])} />{design.logo ? <div className="uploaded-image"><img src={design.logo} alt="Your center logo" /><div><strong>{logoName}</strong><button onClick={() => fileRef.current?.click()}>Replace image</button></div><button className="icon-button" aria-label="Remove center image" onClick={() => { update('logo', ''); setLogoName(''); }}><X size={18} /></button></div> : <button className={`upload-zone ${dragging ? 'dragging' : ''}`} onClick={() => fileRef.current?.click()} onDragOver={e => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={e => { e.preventDefault(); setDragging(false); void upload(e.dataTransfer.files[0]); }}><span className="upload-icon"><ImagePlus size={21} /></span><span><strong>Click to upload</strong> or drag and drop<small>PNG, JPG or WebP · up to 5 MB</small></span><Upload size={17} /></button>}{uploadError && <p className="error" role="alert">{uploadError}</p>}{design.logo && <Range label="Image size" min={12} max={24} value={design.logoSize} onChange={v => update('logoSize', v)} />}</section>
        </div>
        <aside className="preview-column" aria-label="QR preview and download"><div className="preview-panel"><div className="preview-heading"><span><span className="live-dot" />Live preview</span><button className="reset-button" onClick={() => { setDesign(initial); setLogoName(''); setUploadError(''); setNotice(''); }}><RotateCcw size={14} />Reset style</button></div><div className="preview-ground"><span className="crop crop-tl" /><span className="crop crop-tr" /><span className="crop crop-bl" /><span className="crop crop-br" /><div className="qr-paper">{result.svg ? <img className="qr-image" src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(result.svg)}`} alt="Live preview of your custom QR code" /> : <div className="empty-qr"><QrCode size={48} /><p>{result.error}</p></div>}</div></div><div className={`scan-status ${warning || result.error ? 'warning' : ''}`}>{warning || result.error ? <CircleHelp size={16} /> : <ShieldCheck size={16} />}<span>{result.error || warning || 'High error correction · Clear space preserved'}</span></div><div className="export-controls"><div><label htmlFor="format">File format</label><div className="select-wrap"><select id="format" value={format} onChange={e => setFormat(e.target.value as 'png' | 'svg')}><option value="png">PNG image</option><option value="svg">SVG vector</option></select><ChevronDown size={15} /></div></div><div><label htmlFor="size">{format === 'svg' ? 'Document size' : 'Image size'}</label><div className="select-wrap"><select id="size" value={size} onChange={e => setSize(Number(e.target.value))}><option value={512}>512 × 512 px</option><option value={1024}>1024 × 1024 px</option><option value={2048}>2048 × 2048 px</option><option value={4096}>4096 × 4096 px</option></select><ChevronDown size={15} /></div></div></div><button className="download-button" onClick={() => void download()} disabled={busy || !result.svg}><Download size={19} />{busy ? 'Preparing download…' : 'Download QR code'}<ArrowDown size={18} /></button><p className="download-note" aria-live="polite">{notice || 'Yours to use. No account, no watermarks.'}</p></div><div className="privacy-note"><span><LockKeyhole size={18} /></span><div><strong>Your content stays yours.</strong><p>Everything is generated in your browser. Your links and images never leave your device.</p></div></div></aside>
      </div>
      <section className="tips" id="tips"><div className="tips-title"><Sparkles size={18} /><h2>A few tips for a great QR</h2></div><div className="tip-items"><p><span>01</span>Keep a strong color contrast.</p><p><span>02</span>Give your logo some breathing room.</p><p><span>03</span>Always scan before you share.<ScanLine size={16} /></p></div></section>
      <footer><span><QrCode size={14} />Small code. Endless possibilities.</span><span>Built for your next connection <ArrowRight size={14} /></span></footer>
    </main>
  </>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
