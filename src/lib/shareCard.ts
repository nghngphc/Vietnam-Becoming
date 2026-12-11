import qrcode from 'qrcode-generator';
import type { Lang, World } from '../content/types';
import { ui } from '../content/ui';
import { drawWorldStill } from '../components/WorldCanvas';

export type Format = '9:16' | '4:5' | '1:1' | '16:9';
export const FORMATS: Record<Format, [number, number]> = {
  '9:16': [1080, 1920], // Instagram Stories, TikTok
  '4:5': [1080, 1350], // social feeds
  '1:1': [1080, 1080], // general sharing
  '16:9': [1920, 1080], // exhibition displays
};

const DISPLAY = '"Bricolage Grotesque Variable", "Be Vietnam Pro", sans-serif';
const BODY = '"Be Vietnam Pro", sans-serif';

function wrap(c: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const test = line ? `${line} ${word}` : word;
    if (c.measureText(test).width > maxW && line) { lines.push(line); line = word; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

/** Largest font size (within bounds) at which `text` fits the box; returns the wrapped lines. */
function fit(c: CanvasRenderingContext2D, text: string, font: (px: number) => string, maxW: number, maxH: number, max: number, min: number, lh: number) {
  for (let px = max; px >= min; px -= 2) {
    c.font = font(px);
    const lines = wrap(c, text, maxW);
    if (lines.length * px * lh <= maxH) return { px, lines };
  }
  c.font = font(min);
  return { px: min, lines: wrap(c, text, maxW) };
}

/**
 * Draws the personalised editorial card. Everything on it is either campaign copy
 * (the pledge) or a verified fact with its report page.
 */
export async function drawCard(cv: HTMLCanvasElement, world: World, lang: Lang, format: Format, url: string) {
  const [W, H] = FORMATS[format];
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!;
  await Promise.all([
    document.fonts.load(`800 80px ${DISPLAY}`, 'Việt Nam ĐẾ ờ'),
    document.fonts.load(`500 30px ${BODY}`, 'Việt Nam ĐẾ ờ'),
    document.fonts.load(`700 30px ${BODY}`, 'Việt Nam ĐẾ ờ'),
  ]).catch(() => undefined);

  const wide = W > H;
  const u = Math.min(W, H) / 1080; // layout unit
  const m = 72 * u;
  const { color, ink } = world;

  c.fillStyle = color; c.fillRect(0, 0, W, H);
  // the world's motion system as a quiet still: drawn off-screen, then composited at low alpha
  const layer = document.createElement('canvas'); layer.width = W; layer.height = H;
  const lc = layer.getContext('2d')!; lc.lineWidth = 2;
  drawWorldStill(lc, world.id, W, H, ink);
  c.save(); c.globalAlpha = 0.13; c.drawImage(layer, 0, 0); c.restore();
  c.globalAlpha = 1; c.setLineDash([]);

  // header: campaign identity
  c.fillStyle = ink; c.textBaseline = 'top';
  c.font = `800 ${34 * u}px ${DISPLAY}`;
  c.fillText(ui.campaign[lang].toUpperCase(), m, m);
  c.font = `500 ${24 * u}px ${BODY}`;
  const kicker = `${ui.chooseTitle[lang]}  ·  ${ui.world[lang]} ${world.n}/6`;
  c.fillText(kicker, m, m + 48 * u);

  // footer geometry
  const qrSize = 170 * u;
  const footH = qrSize + 10 * u;
  const footY = H - m - footH;

  // fact panel
  const colW = wide ? (W - m * 3) * 0.42 : W - m * 2;
  const factX = wide ? W - m - colW : m;
  c.font = `500 ${30 * u}px ${BODY}`;
  const factLines = wrap(c, world.fact[lang], colW - 64 * u);
  const factH = factLines.length * 42 * u + 64 * u + 40 * u;
  const factY = wide ? footY - factH - 40 * u : footY - factH - 44 * u;
  c.fillStyle = ink;
  c.beginPath(); c.roundRect(factX, factY, colW, factH, [0, 56 * u, 0, 56 * u]); c.fill();
  c.fillStyle = color;
  c.font = `500 ${30 * u}px ${BODY}`;
  factLines.forEach((l, i) => c.fillText(l, factX + 32 * u, factY + 32 * u + i * 42 * u));
  c.font = `500 ${20 * u}px ${BODY}`;
  c.globalAlpha = 0.85;
  c.fillText(`${lang === 'vi' ? 'Nguồn: Báo cáo thường niên 2024–25 của Hội đồng Anh tại Việt Nam, tr.' : 'Source: British Council in Viet Nam Annual Report 2024–25, p.'} ${world.factSrc}`, factX + 32 * u, factY + factH - 52 * u, colW - 64 * u);
  c.globalAlpha = 1;

  // pledge
  const top = m + 130 * u;
  const pledgeW = wide ? W - m * 3 - colW : W - m * 2;
  const pledgeH = (wide ? footY - 30 * u : factY - 50 * u) - top;
  c.fillStyle = ink;
  const lh = lang === 'vi' ? 1.2 : 1.06;
  const { px, lines } = fit(c, world.pledge[lang], (p) => `800 ${p}px ${DISPLAY}`, pledgeW, pledgeH, 132 * u, 44 * u, lh);
  const blockH = lines.length * px * lh;
  const y0 = top + Math.max(0, (pledgeH - blockH) / (wide ? 2 : 2.4));
  lines.forEach((l, i) => c.fillText(l, m, y0 + i * px * lh));

  // footer: text wordmark (official logo pending), line, QR
  c.fillStyle = ink;
  c.font = `700 ${38 * u}px ${BODY}`;
  c.fillText(ui.orgName[lang], m, footY + footH - 96 * u);
  c.font = `500 ${24 * u}px ${BODY}`;
  c.fillText(`${ui.together[lang]} · ${ui.conceptBadge[lang]}`, m, footY + footH - 44 * u);

  const qr = qrcode(0, 'M'); qr.addData(url); qr.make();
  const n = qr.getModuleCount();
  const qx = W - m - qrSize, qy = footY + 10 * u, cell = (qrSize - 20 * u) / n;
  c.fillStyle = '#FFFFFF';
  c.beginPath(); c.roundRect(qx, qy, qrSize, qrSize, 14 * u); c.fill();
  c.fillStyle = '#23085A';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (qr.isDark(r, k)) c.fillRect(qx + 10 * u + k * cell, qy + 10 * u + r * cell, cell + 0.5, cell + 0.5);
}

export const cardBlob = (cv: HTMLCanvasElement) => new Promise<Blob | null>((res) => cv.toBlob(res, 'image/png'));
