import { renderLetterToCanvas } from './letterEngine';
import type { ThumbnailConfig } from '../types/studio';

export const THUMB_WIDTH = 1280;
export const THUMB_HEIGHT = 720;

function drawThumbnailBackdrop(
  ctx: CanvasRenderingContext2D,
  config: ThumbnailConfig
) {
  const { backdrop, showSunburst } = config;

  if (backdrop === 'arcoiris') {
    const g = ctx.createLinearGradient(0, 0, 0, THUMB_HEIGHT);
    g.addColorStop(0, '#5ec8f2');
    g.addColorStop(0.55, '#bae8ff');
    g.addColorStop(1, '#fff2c2');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, THUMB_WIDTH, THUMB_HEIGHT);

    if (showSunburst) {
      ctx.save();
      ctx.translate(THUMB_WIDTH / 2, THUMB_HEIGHT * 0.56);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
      for (let i = 0; i < 16; i++) {
        ctx.rotate((Math.PI * 2) / 16);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-42, -900);
        ctx.lineTo(42, -900);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    const rings = ['#ff7b7b', '#ffb86b', '#ffe66d', '#7ee081', '#70c5ff'];
    for (let i = 0; i < rings.length; i++) {
      ctx.strokeStyle = rings[i];
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 26;
      ctx.beginPath();
      ctx.arc(640, 740, 560 - i * 24, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (backdrop === 'jardim') {
    const g = ctx.createLinearGradient(0, 0, 0, THUMB_HEIGHT);
    g.addColorStop(0, '#4bb9ee');
    g.addColorStop(0.65, '#c2edff');
    g.addColorStop(1, '#79c964');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, THUMB_WIDTH, THUMB_HEIGHT);

    if (showSunburst) {
      ctx.save();
      ctx.translate(180, 120);
      ctx.fillStyle = 'rgba(255, 232, 117, 0.32)';
      for (let i = 0; i < 12; i++) {
        ctx.rotate((Math.PI * 2) / 12);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-34, -950);
        ctx.lineTo(34, -950);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#ffd94a';
      ctx.beginPath();
      ctx.arc(0, 0, 74, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = '#6ec25a';
    ctx.beginPath();
    ctx.moveTo(0, 540);
    ctx.quadraticCurveTo(640, 460, 1280, 540);
    ctx.lineTo(1280, 720);
    ctx.lineTo(0, 720);
    ctx.closePath();
    ctx.fill();
  } else if (backdrop === 'noite') {
    const g = ctx.createLinearGradient(0, 0, 0, THUMB_HEIGHT);
    g.addColorStop(0, '#182449');
    g.addColorStop(0.65, '#2b4078');
    g.addColorStop(1, '#3d5a99');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, THUMB_WIDTH, THUMB_HEIGHT);

    if (showSunburst) {
      ctx.save();
      ctx.translate(THUMB_WIDTH / 2, THUMB_HEIGHT * 0.56);
      ctx.fillStyle = 'rgba(255, 240, 175, 0.08)';
      for (let i = 0; i < 16; i++) {
        ctx.rotate((Math.PI * 2) / 16);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-38, -900);
        ctx.lineTo(38, -900);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.fillStyle = '#ffe57f';
    const stars = [
      [110, 110, 8],
      [280, 190, 5],
      [1090, 120, 9],
      [1180, 240, 6],
      [140, 480, 6],
      [1140, 490, 7],
      [640, 95, 5],
    ];
    for (const [sx, sy, sr] of stars) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (backdrop === 'neon') {
    const g = ctx.createLinearGradient(0, 0, 0, THUMB_HEIGHT);
    g.addColorStop(0, '#070918');
    g.addColorStop(1, '#1c103b');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, THUMB_WIDTH, THUMB_HEIGHT);

    ctx.save();
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.32)';
    ctx.lineWidth = 2;
    for (let i = -7; i <= 7; i++) {
      ctx.beginPath();
      ctx.moveTo(THUMB_WIDTH / 2 + i * 65, 510);
      ctx.lineTo(THUMB_WIDTH / 2 + i * 210, THUMB_HEIGHT);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(236, 72, 153, 0.72)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(THUMB_WIDTH / 2, THUMB_HEIGHT * 0.58, 250, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  } else if (backdrop === 'steampunk') {
    const g = ctx.createLinearGradient(0, 0, 0, THUMB_HEIGHT);
    g.addColorStop(0, '#e8dcc6');
    g.addColorStop(1, '#bda178');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, THUMB_WIDTH, THUMB_HEIGHT);

    ctx.strokeStyle = 'rgba(107, 62, 27, 0.3)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(170, 560, 120, 0, Math.PI * 2);
    ctx.arc(1120, 180, 110, 0, Math.PI * 2);
    ctx.stroke();
  } else if (backdrop === 'aurora') {
    const g = ctx.createLinearGradient(0, 0, 0, THUMB_HEIGHT);
    g.addColorStop(0, '#070f26');
    g.addColorStop(1, '#1b355e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, THUMB_WIDTH, THUMB_HEIGHT);

    const aur = ctx.createLinearGradient(0, 140, THUMB_WIDTH, 420);
    aur.addColorStop(0, 'rgba(56, 239, 125, 0.32)');
    aur.addColorStop(0.5, 'rgba(34, 211, 238, 0.3)');
    aur.addColorStop(1, 'rgba(168, 85, 247, 0.34)');
    ctx.fillStyle = aur;
    ctx.beginPath();
    ctx.moveTo(0, 320);
    ctx.quadraticCurveTo(420, 170, 840, 290);
    ctx.quadraticCurveTo(1080, 360, 1280, 220);
    ctx.lineTo(1280, 490);
    ctx.lineTo(0, 490);
    ctx.closePath();
    ctx.fill();
  } else if (backdrop === 'shabby') {
    const g = ctx.createLinearGradient(0, 0, 0, THUMB_HEIGHT);
    g.addColorStop(0, '#fcf6ef');
    g.addColorStop(1, '#f4e6de');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, THUMB_WIDTH, THUMB_HEIGHT);

    ctx.fillStyle = 'rgba(225, 168, 178, 0.28)';
    for (let y = 70; y < THUMB_HEIGHT; y += 90) {
      for (let x = 70; x < THUMB_WIDTH; x += 110) {
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (backdrop === 'cartoon') {
    const g = ctx.createLinearGradient(0, 0, 0, THUMB_HEIGHT);
    g.addColorStop(0, '#5bc8ff');
    g.addColorStop(0.7, '#d0f2ff');
    g.addColorStop(1, '#8ee05a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, THUMB_WIDTH, THUMB_HEIGHT);

    ctx.fillStyle = '#8ee05a';
    ctx.strokeStyle = '#1c211f';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, 540);
    ctx.quadraticCurveTo(640, 460, 1280, 540);
    ctx.lineTo(1280, 720);
    ctx.lineTo(0, 720);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (backdrop === 'synthwave') {
    const g = ctx.createLinearGradient(0, 0, 0, 500);
    g.addColorStop(0, '#13062b');
    g.addColorStop(0.6, '#4c0f66');
    g.addColorStop(1, '#d93878');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, THUMB_WIDTH, 500);
    ctx.fillStyle = '#15062b';
    ctx.fillRect(0, 500, THUMB_WIDTH, 220);

    const sun = ctx.createLinearGradient(0, 180, 0, 460);
    sun.addColorStop(0, '#ffe600');
    sun.addColorStop(1, '#ff2e93');
    ctx.fillStyle = sun;
    ctx.beginPath();
    ctx.arc(640, 370, 175, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(236, 72, 153, 0.72)';
    ctx.lineWidth = 2.5;
    for (let i = -8; i <= 8; i++) {
      ctx.beginPath();
      ctx.moveTo(640 + i * 55, 500);
      ctx.lineTo(640 + i * 210, THUMB_HEIGHT);
      ctx.stroke();
    }
  } else if (backdrop === 'artepop') {
    ctx.fillStyle = '#ffe548';
    ctx.fillRect(0, 0, THUMB_WIDTH, THUMB_HEIGHT);
    ctx.fillStyle = 'rgba(239, 68, 68, 0.24)';
    for (let y = 36; y < THUMB_HEIGHT; y += 52) {
      for (let x = 36; x < THUMB_WIDTH; x += 52) {
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, THUMB_WIDTH - 36, THUMB_HEIGHT - 36);
  } else {
    const g = ctx.createLinearGradient(0, 0, THUMB_WIDTH, THUMB_HEIGHT);
    g.addColorStop(0, '#fff7e8');
    g.addColorStop(1, '#f0e7d5');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, THUMB_WIDTH, THUMB_HEIGHT);

    if (showSunburst) {
      ctx.save();
      ctx.translate(THUMB_WIDTH / 2, THUMB_HEIGHT * 0.56);
      ctx.fillStyle = 'rgba(44, 122, 115, 0.08)';
      for (let i = 0; i < 16; i++) {
        ctx.rotate((Math.PI * 2) / 16);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-40, -900);
        ctx.lineTo(40, -900);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.strokeStyle = 'rgba(44, 122, 115, 0.3)';
    ctx.lineWidth = 8;
    ctx.setLineDash([22, 16]);
    ctx.strokeRect(26, 26, THUMB_WIDTH - 52, THUMB_HEIGHT - 52);
    ctx.setLineDash([]);
  }
}

function drawStrokedHeadline(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  fontSize: number,
  fillColor: string,
  isDarkBg: boolean
) {
  ctx.save();
  ctx.font = `700 ${fontSize}px "Bricolage Grotesque", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 8;

  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(12, Math.round(fontSize * 0.22));
  ctx.strokeStyle = isDarkBg ? '#131a2e' : '#ffffff';
  ctx.strokeText(text, cx, cy);

  ctx.shadowColor = 'transparent';
  ctx.fillStyle = fillColor;
  ctx.fillText(text, cx, cy);
  ctx.restore();
}

export async function renderThumbnailToCanvas(
  canvas: HTMLCanvasElement,
  config: ThumbnailConfig
): Promise<void> {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = THUMB_WIDTH;
  canvas.height = THUMB_HEIGHT;

  drawThumbnailBackdrop(ctx, config);

  const activeLetters =
    config.layout === 'destaque'
      ? config.letters.slice(0, 1)
      : config.layout === 'dupla'
        ? config.letters.slice(0, 2)
        : config.letters.slice(0, 3);

  const bitmaps = await Promise.all(
    activeLetters.map((letterCfg) => renderLetterToCanvas(letterCfg, 720, false))
  );

  if (config.layout === 'destaque' && bitmaps[0]) {
    const bm = bitmaps[0];
    const targetW = 500;
    const targetH = (bm.height / bm.width) * targetW;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.22)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 14;
    ctx.drawImage(bm, THUMB_WIDTH / 2 - targetW / 2, 245, targetW, targetH);
    ctx.restore();
  } else if (config.layout === 'dupla') {
    const slots = [
      { x: 360, y: 265, w: 410, rot: -0.05 },
      { x: 920, y: 265, w: 410, rot: 0.05 },
    ];
    bitmaps.forEach((bm, idx) => {
      const slot = slots[idx];
      if (!slot) return;
      const h = (bm.height / bm.width) * slot.w;
      ctx.save();
      ctx.translate(slot.x, slot.y + h / 2);
      ctx.rotate(slot.rot);
      ctx.shadowColor = 'rgba(0,0,0,0.2)';
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 12;
      ctx.drawImage(bm, -slot.w / 2, -h / 2, slot.w, h);
      ctx.restore();
    });
  } else {
    const slots = [
      { x: 260, y: 295, w: 340, rot: -0.06 },
      { x: 640, y: 245, w: 400, rot: 0 },
      { x: 1020, y: 295, w: 340, rot: 0.06 },
    ];
    const order = [0, 2, 1];
    for (const idx of order) {
      const bm = bitmaps[idx];
      const slot = slots[idx];
      if (!bm || !slot) continue;
      const h = (bm.height / bm.width) * slot.w;
      ctx.save();
      ctx.translate(slot.x, slot.y + h / 2);
      ctx.rotate(slot.rot);
      ctx.shadowColor = 'rgba(0,0,0,0.22)';
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 12;
      ctx.drawImage(bm, -slot.w / 2, -h / 2, slot.w, h);
      ctx.restore();
    }
  }

  const isDarkBg =
    config.backdrop === 'noite' ||
    config.backdrop === 'neon' ||
    config.backdrop === 'aurora' ||
    config.backdrop === 'synthwave';

  if (config.headline.trim()) {
    const text = config.headline.trim().toUpperCase();
    const fontSize = text.length > 24 ? 66 : text.length > 17 ? 78 : 92;
    drawStrokedHeadline(
      ctx,
      text,
      THUMB_WIDTH / 2,
      104,
      fontSize,
      isDarkBg ? '#ffd95e' : config.accentColor,
      isDarkBg
    );
  }

  if (config.subheadline.trim()) {
    const sub = config.subheadline.trim();
    ctx.save();
    ctx.font = '700 32px "DM Sans", sans-serif';
    const textW = ctx.measureText(sub).width;
    const boxW = Math.min(THUMB_WIDTH - 120, textW + 64);
    const boxH = 58;
    const boxX = THUMB_WIDTH / 2 - boxW / 2;
    const boxY = 172;

    ctx.fillStyle = isDarkBg ? '#ffd95e' : '#1d2421';
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 16);
    ctx.fill();

    ctx.fillStyle = isDarkBg ? '#1d2421' : '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(sub, THUMB_WIDTH / 2, boxY + boxH / 2 + 1);
    ctx.restore();
  }

  if (config.showBadge && config.badgeText.trim()) {
    const badge = config.badgeText.trim().toUpperCase();
    ctx.save();
    ctx.font = '700 26px "JetBrains Mono", monospace';
    const bw = ctx.measureText(badge).width + 44;
    const bh = 52;
    const bx = THUMB_WIDTH - bw - 36;
    const by = THUMB_HEIGHT - bh - 34;

    ctx.fillStyle = '#e03e2d';
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 14);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badge, bx + bw / 2, by + bh / 2 + 1);
    ctx.restore();
  }
}

export function downloadThumbnailPng(canvas: HTMLCanvasElement) {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'thumbnail-alfabeto-az-1280x720.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, 'image/png');
}
