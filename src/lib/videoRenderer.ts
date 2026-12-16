import { drawWordIllustration } from './exampleIllustrations';
import {
  LETTERS,
  STYLES,
  VB,
  WORD_BANK,
  getCachedLetterCanvas,
  mixColor,
  renderLetterToCanvas,
} from './letterEngine';
import type { KidsAudioEngine } from './audioEngine';
import type {
  EntranceAnimId,
  ExitAnimId,
  IdleAnimId,
  SceneItem,
  SequenceSettings,
} from '../types/studio';

export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;

export const ENTRANCE_ANIMS: { id: EntranceAnimId; label: string }[] = [
  { id: 'pulo_squash', label: 'Pulo elástico com squash' },
  { id: 'desenho', label: 'Desenho à mão se traçando' },
  { id: 'montagem', label: 'Montagem de peças' },
  { id: 'balao_infla', label: 'Letra balão' },
  { id: 'carimbo', label: 'Carimbo com estrelinhas' },
  { id: 'origami', label: 'Origami desdobrando' },
];

export const IDLE_ANIMS: { id: IdleAnimId; label: string }[] = [
  { id: 'respiracao', label: 'Respiração sutil' },
  { id: 'rede', label: 'Balanço de rede' },
  { id: 'flutuacao', label: 'Flutuação' },
  { id: 'olhinhos', label: 'Olhinhos que seguem' },
  { id: 'piscadinha', label: 'Olhinhos piscando' },
  { id: 'brilho', label: 'Brilho que passa' },
  { id: 'gelatina', label: 'Gelatina tremendo' },
  { id: 'pulo_continuo', label: 'Letra pulando com squash' },
  { id: 'confete_letras', label: 'Confete de letrinhas' },
  { id: 'danca_musical', label: 'Dança musical' },
  { id: 'giro_alegre', label: 'Giro alegre' },
  { id: 'soletrando_letras', label: 'Palavra soletrada letra por letra' },
];

export const EXIT_ANIMS: { id: ExitAnimId; label: string }[] = [
  { id: 'baloes', label: 'Voo com balões' },
  { id: 'estrelas', label: 'Desmanche em estrelas' },
  { id: 'sorvete', label: 'Derrete como sorvete' },
  { id: 'portinha', label: 'Portinha mágica' },
];

const easeOutBack = (t: number): number => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp01((x - edge0) / Math.max(0.0001, edge1 - edge0));
  return t * t * (3 - 2 * t);
};

let scratchCanvas: HTMLCanvasElement | null = null;
function getScratchCanvas(w: number, h: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  if (!scratchCanvas) {
    scratchCanvas = document.createElement('canvas');
  }
  if (scratchCanvas.width !== w || scratchCanvas.height !== h) {
    scratchCanvas.width = w;
    scratchCanvas.height = h;
  }
  return scratchCanvas;
}

const letterPathCache = new Map<string, Path2D>();
function getLetterPath2D(letterId: keyof typeof LETTERS): Path2D | null {
  if (typeof Path2D === 'undefined') return null;
  const hit = letterPathCache.get(letterId);
  if (hit) return hit;
  const p = new Path2D(LETTERS[letterId].path);
  letterPathCache.set(letterId, p);
  return p;
}

function drawStarShape(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  points = 5,
  rot = 0
) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const angle = rot + (i * Math.PI) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawCloud(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  alpha = 0.92
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
  ctx.beginPath();
  ctx.arc(0, 0, 52, 0, Math.PI * 2);
  ctx.arc(-50, 14, 38, 0, Math.PI * 2);
  ctx.arc(54, 14, 42, 0, Math.PI * 2);
  ctx.arc(-90, 26, 26, 0, Math.PI * 2);
  ctx.arc(92, 26, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFlower(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  petalColor: string,
  sway: number,
  scale = 1
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(sway);
  ctx.scale(scale, scale);

  ctx.strokeStyle = '#539457';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(6, -24, 0, -48);
  ctx.stroke();

  ctx.translate(0, -50);
  ctx.fillStyle = petalColor;
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    ctx.beginPath();
    ctx.ellipse(0, -13, 8, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#f8c948';
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawBackdrop(
  ctx: CanvasRenderingContext2D,
  scene: SceneItem,
  globalTime: number
) {
  const theme = scene.backdrop;

  if (theme === 'jardim') {
    const grad = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
    grad.addColorStop(0, '#a8def8');
    grad.addColorStop(0.65, '#ddf4fd');
    grad.addColorStop(1, '#eef9e6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

    const sunX = 1660;
    const sunY = 190;
    ctx.save();
    ctx.translate(sunX, sunY);
    ctx.rotate(globalTime * 0.12);
    ctx.fillStyle = 'rgba(255, 224, 114, 0.28)';
    for (let i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.moveTo(-14, -108);
      ctx.lineTo(14, -108);
      ctx.lineTo(0, -165);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#ffd95e';
    ctx.beginPath();
    ctx.arc(0, 0, 88, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const c1 = ((globalTime * 22 + 200) % 2300) - 200;
    const c2 = ((globalTime * 15 + 1150) % 2300) - 200;
    const c3 = ((globalTime * 19 + 1750) % 2300) - 200;
    drawCloud(ctx, c1, 180, 1.15, 0.9);
    drawCloud(ctx, c2, 260, 0.85, 0.82);
    drawCloud(ctx, c3, 145, 0.95, 0.85);

    ctx.fillStyle = '#9dd483';
    ctx.beginPath();
    ctx.moveTo(0, 800);
    ctx.quadraticCurveTo(480, 690, 980, 770);
    ctx.quadraticCurveTo(1480, 850, 1920, 725);
    ctx.lineTo(1920, 1080);
    ctx.lineTo(0, 1080);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#7fc269';
    ctx.beginPath();
    ctx.moveTo(0, 875);
    ctx.quadraticCurveTo(520, 815, 1060, 875);
    ctx.quadraticCurveTo(1540, 935, 1920, 845);
    ctx.lineTo(1920, 1080);
    ctx.lineTo(0, 1080);
    ctx.closePath();
    ctx.fill();

    const sway = Math.sin(globalTime * 1.9) * 0.08;
    drawFlower(ctx, 210, 975, '#ffffff', sway, 1.1);
    drawFlower(ctx, 315, 998, '#ffd466', -sway * 0.9, 0.95);
    drawFlower(ctx, 1610, 968, '#ff9fb8', sway * 1.1, 1.05);
    drawFlower(ctx, 1735, 992, '#ffffff', -sway, 0.9);
  } else if (theme === 'bosque') {
    const grad = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
    grad.addColorStop(0, '#c8ead9');
    grad.addColorStop(0.6, '#e2f4ea');
    grad.addColorStop(1, '#cbe7d4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

    const trees = [
      { x: 180, w: 190, h: 640, c: '#a2d3b8' },
      { x: 480, w: 150, h: 560, c: '#b3dec6' },
      { x: 1420, w: 170, h: 580, c: '#b3dec6' },
      { x: 1730, w: 220, h: 660, c: '#a2d3b8' },
    ];
    for (const tr of trees) {
      ctx.fillStyle = '#97b49e';
      ctx.fillRect(tr.x - 16, 1080 - tr.h, 32, tr.h);
      ctx.fillStyle = tr.c;
      ctx.beginPath();
      ctx.arc(tr.x, 1080 - tr.h, tr.w, 0, Math.PI * 2);
      ctx.arc(tr.x - tr.w * 0.55, 1080 - tr.h + 70, tr.w * 0.72, 0, Math.PI * 2);
      ctx.arc(tr.x + tr.w * 0.55, 1080 - tr.h + 65, tr.w * 0.72, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(255, 244, 173, 0.7)';
    for (let i = 0; i < 14; i++) {
      const px = (i * 173 + globalTime * (14 + (i % 4) * 5)) % 1920;
      const py = 160 + ((i * 97) % 680) + Math.sin(globalTime * 1.4 + i) * 26;
      const r = 4 + (i % 3) * 2.5;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#6faf82';
    ctx.beginPath();
    ctx.moveTo(0, 885);
    ctx.quadraticCurveTo(640, 825, 1280, 880);
    ctx.quadraticCurveTo(1640, 915, 1920, 865);
    ctx.lineTo(1920, 1080);
    ctx.lineTo(0, 1080);
    ctx.closePath();
    ctx.fill();
  } else if (theme === 'nuvens') {
    const grad = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
    grad.addColorStop(0, '#ffd8c4');
    grad.addColorStop(0.5, '#ffefd9');
    grad.addColorStop(1, '#d7eefc');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

    const rbColors = [
      'rgba(255, 148, 148, 0.28)',
      'rgba(255, 198, 128, 0.28)',
      'rgba(255, 238, 148, 0.28)',
      'rgba(162, 232, 182, 0.28)',
      'rgba(148, 206, 255, 0.28)',
    ];
    for (let i = 0; i < rbColors.length; i++) {
      ctx.strokeStyle = rbColors[i];
      ctx.lineWidth = 34;
      ctx.beginPath();
      ctx.arc(960, 1060, 790 - i * 32, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }

    const c1 = ((globalTime * 18 + 120) % 2300) - 200;
    const c2 = ((globalTime * 24 + 980) % 2300) - 200;
    drawCloud(ctx, c1, 210, 1.25, 0.85);
    drawCloud(ctx, c2, 310, 0.95, 0.8);
    drawCloud(ctx, 320, 955, 2.5, 0.92);
    drawCloud(ctx, 960, 985, 2.9, 0.95);
    drawCloud(ctx, 1610, 950, 2.4, 0.92);
  } else if (theme === 'neon') {
    const grad = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
    grad.addColorStop(0, '#070918');
    grad.addColorStop(0.65, '#121238');
    grad.addColorStop(1, '#1e0e3d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

    ctx.save();
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.28)';
    ctx.lineWidth = 2.5;
    const horizonY = 760;
    for (let i = -8; i <= 8; i++) {
      ctx.beginPath();
      ctx.moveTo(960 + i * 85, horizonY);
      ctx.lineTo(960 + i * 310, VIDEO_HEIGHT);
      ctx.stroke();
    }
    const scroll = (globalTime * 48) % 60;
    for (let y = horizonY; y <= VIDEO_HEIGHT; y += 44) {
      const yy = y + (scroll * (y - horizonY + 40)) / 320;
      if (yy <= VIDEO_HEIGHT) {
        ctx.beginPath();
        ctx.moveTo(0, yy);
        ctx.lineTo(VIDEO_WIDTH, yy);
        ctx.stroke();
      }
    }
    ctx.restore();

    const pulse = 1 + Math.sin(globalTime * 2.2) * 0.04;
    ctx.save();
    ctx.shadowBlur = 32;
    ctx.shadowColor = '#ec4899';
    ctx.strokeStyle = 'rgba(236, 72, 153, 0.72)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(960, 480, 360 * pulse, 0, Math.PI * 2);
    ctx.stroke();

    ctx.shadowColor = '#22d3ee';
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.65)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(960, 480, 415 * (2 - pulse), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const bars = [
      { x: 180, y: 230, c: '#22d3ee' },
      { x: 1640, y: 210, c: '#f472b6' },
      { x: 260, y: 630, c: '#a855f7' },
      { x: 1580, y: 610, c: '#38bdf8' },
    ];
    bars.forEach((b, idx) => {
      const dy = Math.sin(globalTime * 1.6 + idx) * 16;
      ctx.save();
      ctx.shadowBlur = 22;
      ctx.shadowColor = b.c;
      ctx.strokeStyle = b.c;
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(b.x, b.y + dy);
      ctx.lineTo(b.x + 110, b.y - 34 + dy);
      ctx.stroke();
      ctx.restore();
    });
  } else if (theme === 'steampunk') {
    const grad = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
    grad.addColorStop(0, '#e8dcc6');
    grad.addColorStop(0.55, '#d5c09e');
    grad.addColorStop(1, '#b99c72');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

    ctx.strokeStyle = 'rgba(92, 60, 30, 0.1)';
    ctx.lineWidth = 2;
    for (let x = 0; x < VIDEO_WIDTH; x += 96) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, VIDEO_HEIGHT);
      ctx.stroke();
    }
    for (let y = 0; y < VIDEO_HEIGHT; y += 96) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(VIDEO_WIDTH, y);
      ctx.stroke();
    }

    const drawGear = (
      cx: number,
      cy: number,
      r: number,
      teeth: number,
      angle: number,
      fill: string,
      rim: string
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.fillStyle = fill;
      ctx.strokeStyle = rim;
      ctx.lineWidth = 5;
      for (let i = 0; i < teeth; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / teeth);
        ctx.fillRect(-14, -r - 22, 28, 30);
        ctx.strokeRect(-14, -r - 22, 28, 30);
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d5c09e';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    drawGear(230, 260, 145, 12, globalTime * 0.25, '#c78c3e', '#6d451d');
    drawGear(445, 425, 95, 10, -globalTime * 0.38, '#a66832', '#523114');
    drawGear(1690, 290, 165, 14, -globalTime * 0.2, '#b97c36', '#5c3817');
    drawGear(1490, 510, 92, 9, globalTime * 0.35, '#d59d4a', '#6d451d');

    ctx.fillStyle = '#7e5534';
    ctx.fillRect(0, 845, VIDEO_WIDTH, 235);
    ctx.fillStyle = '#a37146';
    ctx.fillRect(0, 845, VIDEO_WIDTH, 18);
  } else if (theme === 'aurora') {
    const grad = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
    grad.addColorStop(0, '#070f26');
    grad.addColorStop(0.6, '#122147');
    grad.addColorStop(1, '#1b355e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

    for (let i = 0; i < 36; i++) {
      const sx = (i * 197 + 60) % VIDEO_WIDTH;
      const sy = (i * 89 + 40) % 580;
      const tw = 0.45 + 0.55 * Math.sin(globalTime * 2.1 + i);
      ctx.fillStyle = `rgba(255, 250, 214, ${tw.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.5 + (i % 3) * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    const bands = [
      { y: 240, c1: 'rgba(56, 239, 125, 0.35)', c2: 'rgba(34, 211, 238, 0.25)', sp: 0.7 },
      { y: 340, c1: 'rgba(168, 85, 247, 0.32)', c2: 'rgba(236, 72, 153, 0.24)', sp: -0.55 },
      { y: 420, c1: 'rgba(34, 211, 238, 0.28)', c2: 'rgba(56, 239, 125, 0.22)', sp: 0.45 },
    ];
    bands.forEach((b, idx) => {
      const rGrad = ctx.createLinearGradient(0, b.y - 120, 0, b.y + 180);
      rGrad.addColorStop(0, 'transparent');
      rGrad.addColorStop(0.5, b.c1);
      rGrad.addColorStop(1, b.c2);
      ctx.fillStyle = rGrad;
      ctx.beginPath();
      ctx.moveTo(0, b.y + 140);
      for (let x = 0; x <= VIDEO_WIDTH; x += 120) {
        const wave = Math.sin(x * 0.003 + globalTime * b.sp + idx) * 65;
        ctx.lineTo(x, b.y + wave);
      }
      ctx.lineTo(VIDEO_WIDTH, b.y + 220);
      ctx.lineTo(0, b.y + 220);
      ctx.closePath();
      ctx.fill();
    });

    ctx.fillStyle = '#142647';
    ctx.beginPath();
    ctx.moveTo(0, 900);
    ctx.lineTo(280, 720);
    ctx.lineTo(580, 860);
    ctx.lineTo(960, 740);
    ctx.lineTo(1360, 875);
    ctx.lineTo(1660, 710);
    ctx.lineTo(1920, 870);
    ctx.lineTo(1920, 1080);
    ctx.lineTo(0, 1080);
    ctx.closePath();
    ctx.fill();
  } else if (theme === 'shabby') {
    const grad = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
    grad.addColorStop(0, '#fcf6ef');
    grad.addColorStop(1, '#f4e6de');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

    ctx.fillStyle = 'rgba(225, 168, 178, 0.25)';
    for (let y = 80; y < VIDEO_HEIGHT - 80; y += 110) {
      for (let x = 80; x < VIDEO_WIDTH - 40; x += 130) {
        ctx.beginPath();
        ctx.arc(x + ((y / 110) % 2 ? 55 : 0), y, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = '#fffdf9';
    for (let x = 0; x <= VIDEO_WIDTH + 60; x += 72) {
      ctx.beginPath();
      ctx.arc(x, 0, 44, 0, Math.PI);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, VIDEO_HEIGHT, 44, Math.PI, Math.PI * 2);
      ctx.fill();
    }

    const sway = Math.sin(globalTime * 1.5) * 0.06;
    drawFlower(ctx, 180, 985, '#f9a8d4', sway, 1.25);
    drawFlower(ctx, 290, 1005, '#fde68a', -sway, 1.05);
    drawFlower(ctx, 1640, 990, '#fbcfe8', sway, 1.15);
    drawFlower(ctx, 1755, 1005, '#bae6fd', -sway, 1.0);
  } else if (theme === 'cartoon') {
    const grad = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
    grad.addColorStop(0, '#5bc8ff');
    grad.addColorStop(0.7, '#c7efff');
    grad.addColorStop(1, '#e6f9ff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

    ctx.save();
    ctx.translate(1660, 195);
    ctx.fillStyle = '#ffe140';
    ctx.strokeStyle = '#1c211f';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(0, 0, 86, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    const drawComicCloud = (cx: number, cy: number, sc: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(sc, sc);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#1c211f';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, 50, Math.PI * 0.9, Math.PI * 2.1);
      ctx.arc(54, 14, 38, Math.PI * 1.4, Math.PI * 0.4);
      ctx.arc(-52, 14, 38, Math.PI * 0.6, Math.PI * 1.6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };
    const cc1 = ((globalTime * 28 + 240) % 2300) - 200;
    const cc2 = ((globalTime * 20 + 1180) % 2300) - 200;
    drawComicCloud(cc1, 185, 1.25);
    drawComicCloud(cc2, 265, 0.95);

    ctx.fillStyle = '#8ee05a';
    ctx.strokeStyle = '#1c211f';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-10, 830);
    ctx.quadraticCurveTo(560, 720, 1140, 815);
    ctx.quadraticCurveTo(1560, 875, 1930, 770);
    ctx.lineTo(1930, 1090);
    ctx.lineTo(-10, 1090);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (theme === 'synthwave') {
    const grad = ctx.createLinearGradient(0, 0, 0, 740);
    grad.addColorStop(0, '#13062b');
    grad.addColorStop(0.55, '#4c0f66');
    grad.addColorStop(1, '#d93878');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIDEO_WIDTH, 740);

    ctx.save();
    const sunGrad = ctx.createLinearGradient(0, 180, 0, 620);
    sunGrad.addColorStop(0, '#ffe600');
    sunGrad.addColorStop(0.55, '#ff7b29');
    sunGrad.addColorStop(1, '#ff2e93');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(960, 460, 250, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4c0f66';
    for (let y = 470; y < 710; y += 34) {
      const h = 6 + (y - 470) * 0.05;
      ctx.fillRect(700, y, 520, h);
    }
    ctx.restore();

    ctx.fillStyle = '#1b0938';
    ctx.beginPath();
    ctx.moveTo(0, 740);
    ctx.lineTo(240, 610);
    ctx.lineTo(520, 700);
    ctx.lineTo(820, 635);
    ctx.lineTo(1180, 695);
    ctx.lineTo(1520, 595);
    ctx.lineTo(1920, 740);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#15062b';
    ctx.fillRect(0, 740, VIDEO_WIDTH, 340);
    ctx.strokeStyle = 'rgba(236, 72, 153, 0.72)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 740);
    ctx.lineTo(VIDEO_WIDTH, 740);
    ctx.stroke();
    for (let i = -9; i <= 9; i++) {
      ctx.beginPath();
      ctx.moveTo(960 + i * 80, 740);
      ctx.lineTo(960 + i * 330, VIDEO_HEIGHT);
      ctx.stroke();
    }
    const scroll = (globalTime * 55) % 55;
    for (let y = 760; y <= VIDEO_HEIGHT; y += 44) {
      const yy = y + (scroll * (y - 740 + 30)) / 320;
      if (yy <= VIDEO_HEIGHT) {
        ctx.beginPath();
        ctx.moveTo(0, yy);
        ctx.lineTo(VIDEO_WIDTH, yy);
        ctx.stroke();
      }
    }
  } else if (theme === 'artepop') {
    ctx.fillStyle = '#ffe548';
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

    ctx.save();
    ctx.translate(960, 540);
    ctx.rotate(globalTime * 0.06);
    const rayCols = ['#ff4d6d', '#38bdf8', '#ffffff'];
    for (let i = 0; i < 18; i++) {
      ctx.rotate((Math.PI * 2) / 18);
      if (i % 2 === 0) {
        ctx.fillStyle = rayCols[(i / 2) % rayCols.length];
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-95, -1350);
        ctx.lineTo(95, -1350);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();

    ctx.fillStyle = 'rgba(234, 88, 12, 0.22)';
    for (let y = 40; y < VIDEO_HEIGHT; y += 64) {
      for (let x = 40; x < VIDEO_WIDTH; x += 64) {
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, VIDEO_WIDTH - 48, VIDEO_HEIGHT - 48);
  } else {
    ctx.fillStyle = mixColor(scene.letter.body, '#ffffff', 0.88);
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

    ctx.fillStyle = 'rgba(60, 70, 62, 0.08)';
    for (let y = 48; y < VIDEO_HEIGHT; y += 64) {
      for (let x = 48; x < VIDEO_WIDTH; x += 64) {
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const pulse = 1 + Math.sin(globalTime * 1.6) * 0.018;
    ctx.fillStyle = mixColor(scene.letter.body, '#ffffff', 0.72);
    ctx.beginPath();
    ctx.arc(960, 520, 390 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = mixColor(scene.letter.body, '#ffffff', 0.52);
    ctx.setLineDash([18, 14]);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(960, 520, 415 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawMusicNotes(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  localTime: number,
  color: string,
  count = 3
) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const phase = (localTime * 0.72 + i * (1 / count)) % 1;
    const side = i % 2 === 0 ? 1 : -1;
    const x = cx + side * (185 + i * 32) + Math.sin(phase * Math.PI * 2 + i) * 18;
    const y = cy - 75 - phase * 135;
    const alpha = Math.sin(phase * Math.PI) * 0.88;
    ctx.fillStyle = color;
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.beginPath();
    ctx.ellipse(x, y, 10, 7.5, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + 7, y - 32, 3.8, 32);
    ctx.fillRect(x + 7, y - 32, 15, 6.5);
  }
  ctx.restore();
}

function drawMiniLetterConfetti(
  ctx: CanvasRenderingContext2D,
  scene: SceneItem,
  localTime: number,
  isDarkScene: boolean
) {
  const letters = ['A', 'E', 'I', 'O', 'U', scene.letter.letter, 'B', 'C', '★'];
  const colors = isDarkScene
    ? ['#fde047', '#38bdf8', '#f472b6', '#4ade80', scene.letter.accent]
    : [scene.letter.body, scene.letter.accent, '#f59e0b', '#10b981', '#ec4899'];

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < 18; i++) {
    const speed = 110 + (i % 5) * 38;
    const xBase = ((i * 113 + 70) % (VIDEO_WIDTH - 140)) + 70;
    const x = xBase + Math.sin(localTime * 2.2 + i) * 34;
    const y = ((localTime * speed + i * 95) % (VIDEO_HEIGHT + 120)) - 60;
    const rot = localTime * (i % 2 === 0 ? 1.8 : -1.6) + i;
    const size = 28 + (i % 3) * 10;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = 0.72;
    ctx.fillStyle = colors[i % colors.length];
    ctx.font = `700 ${size}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText(letters[i % letters.length], 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function drawSpelledWord(
  ctx: CanvasRenderingContext2D,
  word: string,
  progress: number,
  cx: number,
  cy: number,
  bodyColor: string,
  accentColor: string,
  maxWidth = 580
) {
  const chars = Array.from(word);
  if (!chars.length) return;
  const totalChars = chars.length;
  const revealedExact = clamp01(progress) * totalChars;
  const tileGap = chars.length > 8 ? 6 : 10;
  const tileSize = Math.min(54, Math.floor((maxWidth - tileGap * (totalChars - 1)) / totalChars));
  const rowW = totalChars * tileSize + (totalChars - 1) * tileGap;
  const startX = cx - rowW / 2;

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < totalChars; i++) {
    const ch = chars[i];
    const appear = clamp01((revealedExact - i) * 1.4);
    const isCurrent = Math.floor(revealedExact) === i && progress < 1;
    const pop = appear > 0 ? easeOutBack(appear) * (isCurrent ? 1.14 : 1) : 0;
    const tx = startX + i * (tileSize + tileGap) + tileSize / 2;

    // Blank placeholder slot
    ctx.fillStyle = 'rgba(29, 36, 33, 0.08)';
    ctx.beginPath();
    ctx.roundRect(tx - tileSize / 2, cy - tileSize / 2, tileSize, tileSize, 12);
    ctx.fill();

    if (appear > 0.02) {
      ctx.save();
      ctx.translate(tx, cy);
      ctx.scale(pop, pop);
      ctx.fillStyle = i === 0 ? bodyColor : isCurrent ? accentColor : '#1e2623';
      ctx.beginPath();
      ctx.roundRect(-tileSize / 2, -tileSize / 2, tileSize, tileSize, 12);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = `700 ${Math.round(tileSize * 0.56)}px "Bricolage Grotesque", sans-serif`;
      ctx.fillText(ch.toUpperCase(), 0, 2);
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawMysteryLetterCard(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  localTime: number,
  scene: SceneItem,
  alpha: number
) {
  if (alpha <= 0.01) return;
  const pulse = 1 + Math.sin(localTime * 5.2) * 0.045;
  const wobble = Math.sin(localTime * 3.4) * 0.04;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  ctx.rotate(wobble);
  ctx.scale(scale * pulse, scale * pulse);

  const cardW = 360;
  const cardH = 420;
  ctx.fillStyle = '#fffdf6';
  ctx.beginPath();
  ctx.roundRect(-cardW / 2, -cardH / 2, cardW, cardH, 48);
  ctx.fill();

  ctx.strokeStyle = scene.letter.accent;
  ctx.lineWidth = 10;
  ctx.stroke();

  ctx.strokeStyle = scene.letter.body;
  ctx.setLineDash([16, 12]);
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-cardW / 2 + 18, -cardH / 2 + 18, cardW - 36, cardH - 36, 36);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = scene.letter.body;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 220px "Bricolage Grotesque", sans-serif';
  ctx.fillText('?', 0, -24);

  ctx.fillStyle = '#1e2623';
  ctx.font = '700 32px "Bricolage Grotesque", sans-serif';
  ctx.fillText('Qual é a letra?', 0, 148);
  ctx.restore();
}

function drawModeHud(
  ctx: CanvasRenderingContext2D,
  scene: SceneItem,
  settings: SequenceSettings,
  localTime: number,
  dur: number,
  activeWord: string
) {
  const mode = settings.orderMode;
  if (mode === 'az' || mode === 'aleatorio') return;

  const fade = Math.min(clamp01(localTime / 0.25), clamp01((dur - localTime) / 0.25));
  if (fade <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = fade;

  if (mode === 'so_vogais') {
    const vowels = ['A', 'E', 'I', 'O', 'U'];
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    ctx.roundRect(68, 48, 344, 62, 16);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    vowels.forEach((v, i) => {
      const vx = 108 + i * 66;
      const isCur = scene.letter.letter === v;
      if (isCur) {
        ctx.fillStyle = scene.letter.body;
        ctx.beginPath();
        ctx.roundRect(vx - 22, 57, 44, 44, 11);
        ctx.fill();
      }
      ctx.fillStyle = isCur ? '#ffffff' : '#56645e';
      ctx.font = '700 28px "Bricolage Grotesque", sans-serif';
      ctx.fillText(v, vx, 80);
    });
  } else if (mode === 'abc_cantado') {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    ctx.roundRect(68, 48, 1080, 62, 16);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    alphabet.forEach((ch, i) => {
      const ax = 96 + i * 40.5;
      const isCur = scene.letter.letter === ch;
      if (isCur) {
        ctx.fillStyle = scene.letter.body;
        ctx.beginPath();
        ctx.roundRect(ax - 17, 56, 34, 46, 10);
        ctx.fill();
      }
      ctx.fillStyle = isCur ? '#ffffff' : '#56645e';
      ctx.font = isCur
        ? '700 26px "Bricolage Grotesque", sans-serif'
        : '600 20px "Bricolage Grotesque", sans-serif';
      ctx.fillText(ch, ax, 80);
    });
  } else if (mode === 'abc_animais') {
    const wordEntry = WORD_BANK[scene.letter.letter]?.find((w) => w.word === activeWord);
    const label = wordEntry?.isBrazilianAnimal
      ? 'ABC dos Animais · Fauna Brasileira'
      : 'ABC dos Animais';
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    ctx.roundRect(68, 48, wordEntry?.isBrazilianAnimal ? 430 : 250, 56, 14);
    ctx.fill();
    ctx.fillStyle = '#1e2623';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '700 23px "Bricolage Grotesque", sans-serif';
    ctx.fillText(label, 90, 77);
  } else if (mode === 'qual_letra') {
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    ctx.roundRect(68, 48, 300, 56, 14);
    ctx.fill();
    ctx.fillStyle = '#1e2623';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '700 23px "Bricolage Grotesque", sans-serif';
    ctx.fillText('Qual é a letra?', 90, 77);
  } else if (mode === 'soletrando') {
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    ctx.roundRect(68, 48, 290, 56, 14);
    ctx.fill();
    ctx.fillStyle = '#1e2623';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '700 23px "Bricolage Grotesque", sans-serif';
    ctx.fillText('Modo Soletrando', 90, 77);
  }

  ctx.restore();
}

function drawNamedSpotlight(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  intensity: number,
  time: number,
  accentColor: string
) {
  if (intensity <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = intensity;

  const grad = ctx.createRadialGradient(0, 0, 50, 0, 0, 390);
  grad.addColorStop(0, 'rgba(255, 246, 179, 0.72)');
  grad.addColorStop(0.45, 'rgba(255, 224, 102, 0.32)');
  grad.addColorStop(1, 'rgba(255, 224, 102, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, 390, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(time * 0.45);
  for (let i = 0; i < 10; i++) {
    ctx.rotate((Math.PI * 2) / 10);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 248, 196, 0.36)' : 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-26, -340);
    ctx.lineTo(26, -340);
    ctx.closePath();
    ctx.fill();
  }

  ctx.strokeStyle = mixColor(accentColor, '#ffe066', 0.65);
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, 265 + Math.sin(time * 8) * 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawExampleShowcase(
  ctx: CanvasRenderingContext2D,
  scene: SceneItem,
  alpha: number,
  popScale: number,
  localTime: number,
  spellProgress?: number,
  hideWordText = false
) {
  if (alpha <= 0.01 || popScale <= 0.05) return;
  const letterDef = LETTERS[scene.letter.letter];
  const word = scene.word || letterDef.exemplo;
  const cardCx = 1235;
  const cardCy = 465;
  const cardW = 670;
  const cardH = 540;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cardCx, cardCy);
  ctx.scale(popScale, popScale);

  // Soft outer glow
  const glow = ctx.createRadialGradient(0, -10, 80, 0, -10, 420);
  glow.addColorStop(0, mixColor(scene.letter.accent, '#ffffff', 0.4));
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.globalAlpha = alpha * 0.42;
  ctx.beginPath();
  ctx.arc(0, -10, 420, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = alpha;

  // Card surface
  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.beginPath();
  ctx.roundRect(-cardW / 2, -cardH / 2, cardW, cardH, 40);
  ctx.fill();

  ctx.strokeStyle = scene.letter.body;
  ctx.lineWidth = 6;
  ctx.stroke();

  // Subtle pastel illustration stage inside card
  ctx.fillStyle = mixColor(scene.letter.body, '#ffffff', 0.9);
  ctx.beginPath();
  ctx.roundRect(-cardW / 2 + 28, -cardH / 2 + 28, cardW - 56, 330, 28);
  ctx.fill();

  // Animated custom illustration for this scene's active word
  drawWordIllustration(ctx, letterDef.id, 0, -76, 150, localTime, word);

  if (hideWordText) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#56645e';
    ctx.font = '700 44px "Bricolage Grotesque", sans-serif';
    ctx.fillText('Começa com qual letra?', 0, 182);
  } else if (spellProgress !== undefined) {
    drawSpelledWord(
      ctx,
      word,
      spellProgress,
      0,
      182,
      scene.letter.body,
      scene.letter.accent,
      cardW - 72
    );
  } else {
    // Highlighted word typography
    const firstChar = word.charAt(0);
    const restWord = word.slice(1);

    ctx.textBaseline = 'middle';
    ctx.font = '700 84px "Bricolage Grotesque", sans-serif';
    const firstW = ctx.measureText(firstChar).width;
    ctx.font = '700 72px "Bricolage Grotesque", sans-serif';
    const restW = ctx.measureText(restWord).width;
    const totalW = firstW + restW;
    const startX = -totalW / 2;
    const wordY = 182;

    ctx.textAlign = 'left';
    ctx.font = '700 84px "Bricolage Grotesque", sans-serif';
    ctx.fillStyle = scene.letter.body;
    ctx.fillText(firstChar, startX, wordY - 3);

    ctx.strokeStyle = scene.letter.accent;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(startX + 2, wordY + 42);
    ctx.lineTo(startX + firstW - 2, wordY + 42);
    ctx.stroke();

    ctx.font = '700 72px "Bricolage Grotesque", sans-serif';
    ctx.fillStyle = '#1e2623';
    ctx.fillText(restWord, startX + firstW, wordY);
  }

  ctx.restore();
}

function drawDynamicEyesOverlay(
  ctx: CanvasRenderingContext2D,
  scene: SceneItem,
  baseW: number,
  baseH: number,
  mode: 'olhinhos' | 'piscadinha',
  localTime: number,
  lookAtExample: number
) {
  const letterDef = LETTERS[scene.letter.letter];
  const { ex1, ey1, ex2, ey2, er } = letterDef.face;
  const style = scene.letter.style;
  const ink = style === 'kawaii' ? '#4a2e2b' : '#1c211f';
  const sclera = style === 'cordel' ? '#f5ead2' : '#ffffff';

  const mapX = (sx: number) => ((sx - VB[0]) / VB[2] - 0.5) * baseW;
  const mapY = (sy: number) => ((sy - VB[1]) / VB[3] - 0.5) * baseH;
  const mapR = (sr: number) => (sr / VB[2]) * baseW;

  const eyes: { x: number; y: number; r: number; isWink: boolean }[] = [
    { x: mapX(ex1), y: mapY(ey1), r: mapR(er), isWink: false },
    {
      x: mapX(ex2),
      y: mapY(ey2),
      r: mapR(er),
      isWink: scene.letter.expression === 'piscando',
    },
  ];

  if (mode === 'olhinhos') {
    const wanderX = Math.sin(localTime * 2.4) * 0.34;
    const wanderY = Math.cos(localTime * 1.7) * 0.16;
    const targetLookX = lerp(wanderX, 0.36, lookAtExample);
    const targetLookY = lerp(wanderY, 0.04, lookAtExample);

    for (const eye of eyes) {
      if (eye.isWink) continue;
      const erPx = eye.r;
      const prPx = erPx * (style === 'kawaii' ? 0.64 : 0.56);
      const hrPx = erPx * (style === 'kawaii' ? 0.28 : 0.24);
      const px = eye.x + targetLookX * erPx;
      const py = eye.y + targetLookY * erPx;

      ctx.save();
      ctx.fillStyle = sclera;
      ctx.strokeStyle = ink;
      ctx.lineWidth = (1.6 / VB[2]) * baseW;
      ctx.beginPath();
      ctx.arc(eye.x, eye.y, erPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(px, py, prPx, 0, Math.PI * 2);
      ctx.fill();

      if (style === 'rubberhose') {
        ctx.fillStyle = sclera;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + prPx * 0.95, py - prPx * 0.48);
        ctx.lineTo(px + prPx * 0.45, py - prPx * 0.95);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(px - erPx * 0.22, py - erPx * 0.24, hrPx, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  } else {
    // Periodic cute blink
    const cycle = (localTime + 0.55) % 1.65;
    if (cycle >= 0.22) return;
    const closeAmt = Math.sin((cycle / 0.22) * Math.PI);
    if (closeAmt <= 0.04) return;

    for (const eye of eyes) {
      if (eye.isWink) continue;
      const r = eye.r * 1.06;
      const lidBottom = eye.y - r + closeAmt * (r * 2);
      ctx.save();
      ctx.beginPath();
      ctx.arc(eye.x, eye.y, r, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = scene.letter.body;
      ctx.fillRect(eye.x - r - 2, eye.y - r - 2, r * 2 + 4, lidBottom - (eye.y - r) + 3);

      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(2.5, (2.3 / VB[2]) * baseW);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(eye.x - r * 0.9, lidBottom);
      ctx.quadraticCurveTo(eye.x, lidBottom + r * 0.28 * closeAmt, eye.x + r * 0.9, lidBottom);
      ctx.stroke();
      ctx.restore();
    }
  }
}

function drawBitmapWithSheen(
  ctx: CanvasRenderingContext2D,
  bitmap: HTMLCanvasElement,
  targetW: number,
  targetH: number,
  localTime: number
) {
  const sheenPhase = ((localTime + 0.35) % 1.6) / 1.6;
  if (sheenPhase > 0.65) {
    ctx.drawImage(bitmap, -targetW / 2, -targetH / 2, targetW, targetH);
    return;
  }

  const scratch = getScratchCanvas(bitmap.width, bitmap.height);
  if (!scratch) {
    ctx.drawImage(bitmap, -targetW / 2, -targetH / 2, targetW, targetH);
    return;
  }
  const sctx = scratch.getContext('2d');
  if (!sctx) {
    ctx.drawImage(bitmap, -targetW / 2, -targetH / 2, targetW, targetH);
    return;
  }

  sctx.globalCompositeOperation = 'source-over';
  sctx.clearRect(0, 0, scratch.width, scratch.height);
  sctx.drawImage(bitmap, 0, 0);

  sctx.save();
  sctx.globalCompositeOperation = 'source-atop';
  const sweepT = sheenPhase / 0.65;
  const cx = lerp(-scratch.width * 0.4, scratch.width * 1.4, sweepT);
  const bandW = scratch.width * 0.24;
  const grad = sctx.createLinearGradient(cx - bandW, 0, cx + bandW, scratch.height * 0.45);
  grad.addColorStop(0, 'rgba(255,255,255,0)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0.68)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, scratch.width, scratch.height);
  sctx.restore();

  ctx.drawImage(scratch, -targetW / 2, -targetH / 2, targetW, targetH);

  // Sparkling 4-point star glint
  const glintAlpha = Math.sin(sweepT * Math.PI);
  if (glintAlpha > 0.05) {
    ctx.save();
    ctx.globalAlpha *= glintAlpha;
    const gx = lerp(-targetW * 0.28, targetW * 0.28, sweepT);
    const gy = lerp(-targetH * 0.34, targetH * 0.14, sweepT);
    ctx.fillStyle = '#ffffff';
    drawStarShape(ctx, gx, gy, 24, 6, 4, localTime * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawAssemblyPieces(
  ctx: CanvasRenderingContext2D,
  bitmap: HTMLCanvasElement,
  targetW: number,
  targetH: number,
  enterT: number
) {
  const bw = bitmap.width;
  const bh = bitmap.height;
  const halfBW = bw / 2;
  const halfBH = bh / 2;
  const halfW = targetW / 2;
  const halfH = targetH / 2;

  const quads = [
    { sx: 0, sy: 0, dx: -halfW, dy: -halfH, ox: -180, oy: -135, rot: -0.45, delay: 0 },
    { sx: halfBW, sy: 0, dx: 0, dy: -halfH, ox: 185, oy: -120, rot: 0.42, delay: 0.12 },
    { sx: 0, sy: halfBH, dx: -halfW, dy: 0, ox: -165, oy: 135, rot: 0.38, delay: 0.24 },
    { sx: halfBW, sy: halfBH, dx: 0, dy: 0, ox: 175, oy: 125, rot: -0.36, delay: 0.36 },
  ];

  for (const q of quads) {
    const t = clamp01((enterT - q.delay) / (1 - q.delay));
    const ease = easeOutBack(t);
    const offsetX = (1 - ease) * q.ox;
    const offsetY = (1 - ease) * q.oy;
    const r = (1 - ease) * q.rot;
    const cx = q.dx + halfW * 0.5;
    const cy = q.dy + halfH * 0.5;

    ctx.save();
    ctx.globalAlpha *= clamp01(t * 3.5);
    ctx.translate(cx + offsetX, cy + offsetY);
    ctx.rotate(r);
    ctx.drawImage(
      bitmap,
      q.sx,
      q.sy,
      halfBW,
      halfBH,
      -halfW * 0.5,
      -halfH * 0.5,
      halfW,
      halfH
    );
    ctx.restore();
  }
}

function drawHandDrawnEntrance(
  ctx: CanvasRenderingContext2D,
  scene: SceneItem,
  bitmap: HTMLCanvasElement,
  baseW: number,
  baseH: number,
  enterT: number,
  isDarkScene: boolean
) {
  const path = getLetterPath2D(scene.letter.letter);
  if (!path) {
    ctx.save();
    ctx.globalAlpha *= enterT;
    ctx.drawImage(bitmap, -baseW / 2, -baseH / 2, baseW, baseH);
    ctx.restore();
    return;
  }

  const strokeProg = clamp01(enterT / 0.72);
  const fillAlpha = clamp01((enterT - 0.56) / 0.42);
  const outlineAlpha = 1 - clamp01((enterT - 0.8) / 0.2);

  if (fillAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha *= fillAlpha;
    ctx.drawImage(bitmap, -baseW / 2, -baseH / 2, baseW, baseH);
    ctx.restore();
  }

  if (outlineAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha *= outlineAlpha;
    ctx.translate(-baseW / 2, -baseH / 2);
    ctx.scale(baseW / VB[2], baseH / VB[3]);
    ctx.translate(-VB[0], -VB[1]);

    const totalDash = 1500;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([strokeProg * totalDash, totalDash]);

    ctx.strokeStyle = isDarkScene ? '#ffffff' : '#1e2623';
    ctx.lineWidth = 5.5;
    ctx.stroke(path);

    ctx.strokeStyle = scene.letter.body;
    ctx.lineWidth = 2.6;
    ctx.stroke(path);
    ctx.setLineDash([]);

    // Animated sketching pencil orbiting letter contour
    if (strokeProg < 0.98) {
      const ang = strokeProg * Math.PI * 2.2 - Math.PI / 2;
      const px = 120 + Math.cos(ang) * 58;
      const py = 100 + Math.sin(ang) * 58;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.55 + Math.sin(enterT * 28) * 0.14);
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#1e2623';
      ctx.lineWidth = 2.2;
      ctx.fillRect(-5, -36, 10, 28);
      ctx.strokeRect(-5, -36, 10, 28);
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.moveTo(-5, -8);
      ctx.lineTo(5, -8);
      ctx.lineTo(0, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(-5, -43, 10, 7);
      ctx.strokeRect(-5, -43, 10, 7);
      ctx.restore();
    }
    ctx.restore();
  }
}

function drawStampStars(
  ctx: CanvasRenderingContext2D,
  tx: number,
  ty: number,
  enterT: number,
  scale: number,
  scene: SceneItem
) {
  if (enterT < 0.32 || enterT >= 1) return;
  const burst = clamp01((enterT - 0.32) / 0.68);
  const ease = 1 - Math.pow(1 - burst, 3);
  const alpha = 1 - clamp01((burst - 0.45) / 0.55);

  ctx.save();
  ctx.translate(tx, ty);
  ctx.globalAlpha = alpha;

  // Stamp ring shockwave
  ctx.strokeStyle = scene.letter.accent;
  ctx.lineWidth = 6 * (1 - burst);
  ctx.beginPath();
  ctx.arc(0, 0, (120 + ease * 240) * scale, 0, Math.PI * 2);
  ctx.stroke();

  const colors = [scene.letter.body, scene.letter.accent, '#ffd166', '#ffffff'];
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI * 2) / 10 + 0.2;
    const dist = (130 + ease * 220) * scale;
    const sx = Math.cos(angle) * dist;
    const sy = Math.sin(angle) * dist;
    const r = (24 - burst * 8) * scale;
    ctx.fillStyle = colors[i % colors.length];
    drawStarShape(ctx, sx, sy, r, r * 0.46, 5, burst * 2.5 + i);
    ctx.fill();
  }
  ctx.restore();
}

function drawExitBalloons(
  ctx: CanvasRenderingContext2D,
  tx: number,
  ty: number,
  scale: number,
  exitProg: number,
  scene: SceneItem
) {
  const inflate = easeOutBack(clamp01(exitProg / 0.25));
  if (inflate <= 0.02) return;
  const balloons = [
    { dx: -95, dy: -265, color: '#ff5e7e' },
    { dx: 0, dy: -310, color: scene.letter.accent },
    { dx: 95, dy: -260, color: '#38bdf8' },
  ];

  ctx.save();
  ctx.translate(tx, ty);
  ctx.scale(scale, scale);

  for (let i = 0; i < balloons.length; i++) {
    const b = balloons[i];
    const sway = Math.sin(exitProg * 10 + i * 1.4) * 14;
    const bx = b.dx + sway;
    const by = b.dy;

    ctx.strokeStyle = 'rgba(30, 38, 35, 0.55)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(0, -110);
    ctx.quadraticCurveTo(bx * 0.5, (by - 110) * 0.5, bx, by + 56 * inflate);
    ctx.stroke();

    ctx.save();
    ctx.translate(bx, by);
    ctx.scale(inflate, inflate);
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, 48, 58, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath();
    ctx.ellipse(-14, -18, 10, 18, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawExitStarsDissolve(
  ctx: CanvasRenderingContext2D,
  tx: number,
  ty: number,
  scale: number,
  exitProg: number,
  scene: SceneItem
) {
  const colors = ['#ffd166', scene.letter.body, scene.letter.accent, '#ffffff'];
  const alpha = 1 - clamp01((exitProg - 0.6) / 0.4);
  ctx.save();
  ctx.translate(tx, ty);
  ctx.globalAlpha = alpha;
  for (let i = 0; i < 16; i++) {
    const ang = (i * Math.PI * 2) / 16 + exitProg * 1.4;
    const dist = (40 + easeInOutCubic(exitProg) * 340) * scale;
    const x = Math.cos(ang) * dist;
    const y = Math.sin(ang) * dist - exitProg * 60;
    const r = (28 * (1 - exitProg * 0.5) + (i % 3) * 6) * scale;
    ctx.fillStyle = colors[i % colors.length];
    drawStarShape(ctx, x, y, r, r * 0.45, 5, exitProg * 5 + i);
    ctx.fill();
  }
  ctx.restore();
}

function drawIceCreamPuddle(
  ctx: CanvasRenderingContext2D,
  tx: number,
  ty: number,
  scale: number,
  exitProg: number,
  scene: SceneItem
) {
  const puddleGrow = easeInOutCubic(clamp01(exitProg / 0.7));
  const fadeOut = 1 - clamp01((exitProg - 0.78) / 0.22);
  ctx.save();
  ctx.globalAlpha = 0.85 * fadeOut;
  ctx.fillStyle = scene.letter.body;
  ctx.beginPath();
  ctx.ellipse(tx, ty + 200 * scale, 220 * scale * puddleGrow, 36 * scale * puddleGrow, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = scene.letter.accent;
  ctx.beginPath();
  ctx.ellipse(tx + 40 * scale, ty + 206 * scale, 95 * scale * puddleGrow, 16 * scale * puddleGrow, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawMagicDoor(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  exitProg: number,
  scene: SceneItem
) {
  const doorPop = easeOutBack(clamp01(exitProg / 0.24));
  const doorClose = 1 - easeInOutCubic(clamp01((exitProg - 0.78) / 0.22));
  const doorScale = Math.max(0, doorPop * doorClose) * scale;
  if (doorScale <= 0.02) return;

  const openAmt =
    exitProg < 0.25
      ? easeInOutCubic(exitProg / 0.25)
      : exitProg < 0.72
      ? 1
      : 1 - easeInOutCubic((exitProg - 0.72) / 0.28);

  const w = 230;
  const h = 340;

  ctx.save();
  ctx.translate(cx, cy + 20 * scale);
  ctx.scale(doorScale, doorScale);

  // Outer glowing doorframe
  ctx.fillStyle = '#7c4d2b';
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, [120, 120, 18, 18]);
  ctx.fill();
  ctx.stroke();

  // Warm golden portal inside
  const portalGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, 180);
  portalGrad.addColorStop(0, '#fffbeb');
  portalGrad.addColorStop(0.55, '#fde047');
  portalGrad.addColorStop(1, mixColor(scene.letter.accent, '#f59e0b', 0.5));
  ctx.fillStyle = portalGrad;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, [110, 110, 12, 12]);
  ctx.fill();

  // Swinging door leaf
  const leafW = Math.max(18, w * (1 - openAmt * 0.82));
  ctx.fillStyle = '#9a6338';
  ctx.strokeStyle = '#5c381c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, leafW, h, [110 * (1 - openAmt * 0.6), 14, 12, 12]);
  ctx.fill();
  ctx.stroke();

  // Golden doorknob
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(-w / 2 + leafW - 18, 10, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function renderFrameToCanvas(
  ctx: CanvasRenderingContext2D,
  scenes: SceneItem[],
  bitmapMap: Map<string, HTMLCanvasElement>,
  elapsedSec: number,
  settings: SequenceSettings
) {
  if (!scenes.length) {
    ctx.fillStyle = '#e9ebe7';
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);
    return;
  }

  let accum = 0;
  let sceneIndex = 0;
  let localTime = 0;
  const totalDur = scenes.reduce((s, item) => s + item.durationSec, 0);
  const clampedTime = Math.max(0, Math.min(elapsedSec, totalDur - 0.0001));

  for (let i = 0; i < scenes.length; i++) {
    const dur = scenes[i].durationSec;
    if (clampedTime < accum + dur || i === scenes.length - 1) {
      sceneIndex = i;
      localTime = clampedTime - accum;
      break;
    }
    accum += dur;
  }

  const scene = scenes[sceneIndex];
  const dur = scene.durationSec;
  const letterDef = LETTERS[scene.letter.letter];
  const activeWord = scene.word || letterDef.exemplo;

  // 1. Animated Backdrop
  drawBackdrop(ctx, scene, elapsedSec);

  // 2. Phase timings
  const enterDur = Math.min(0.72, dur * 0.28);
  const exitDur = Math.min(0.68, dur * 0.25);
  const exitStart = dur - exitDur;

  const enterT = clamp01(localTime / enterDur);
  const exitProg = localTime > exitStart ? clamp01((localTime - exitStart) / exitDur) : 0;

  // Resolve effective animation IDs (allow global override or per-scene)
  const entranceId: EntranceAnimId =
    settings.entranceMode === 'auto' ? scene.entrance : settings.entranceMode;
  const idleId: IdleAnimId =
    settings.idleMode === 'auto' ? scene.animation : settings.idleMode;
  const exitId: ExitAnimId =
    settings.exitMode === 'auto' ? scene.exit : settings.exitMode;

  const isQuizMode = settings.orderMode === 'qual_letra';
  const quizRevealT = Math.min(dur * 0.48, Math.max(1.15, dur * 0.44));
  const isQuizRevealed = !isQuizMode || localTime >= quizRevealT;
  const quizRevealPop = isQuizMode
    ? easeOutBack(clamp01((localTime - quizRevealT) / 0.42))
    : 1;

  const isSpellingActive =
    settings.orderMode === 'soletrando' || idleId === 'soletrando_letras';
  const spellStart = Math.max(enterDur * 0.72, dur * 0.38);
  const spellEnd = Math.max(spellStart + 0.5, exitStart - 0.35);
  const spellProgress = isSpellingActive
    ? clamp01((localTime - spellStart) / (spellEnd - spellStart))
    : undefined;

  let tx = VIDEO_WIDTH * 0.5;
  let ty = VIDEO_HEIGHT * 0.48 + scene.yOffset;
  let sx = scene.scaleFactor;
  let sy = scene.scaleFactor;
  let rot = 0;
  let skewX = 0;
  let alpha = 1;

  // Educational Focus Choreography ("acende quando é nomeada, encolhe pro canto quando o exemplo aparece")
  let namedGlow = 0;
  let exampleAlpha = 0;
  let examplePop = 0;
  let focusMoveT = 0;

  if ((settings.focusChoreography || isQuizMode) && dur >= 2.0) {
    const namedStart = enterDur * 0.55;
    const splitT = isQuizMode ? Math.min(dur * 0.22, enterDur * 0.85) : dur * 0.44;
    if (settings.showWordCards) {
      namedGlow = isQuizMode
        ? smoothstep(quizRevealT, quizRevealT + 0.2, localTime) *
          (1 - smoothstep(exitStart - 0.18, exitStart, localTime))
        : smoothstep(namedStart, namedStart + 0.22, localTime) *
          (1 - smoothstep(splitT - 0.14, splitT + 0.14, localTime));

      focusMoveT = easeInOutCubic(
        clamp01(
          (localTime - splitT) /
            Math.min(0.42, Math.max(0.24, (exitStart - splitT) * 0.35))
        )
      );

      const exIn = easeOutBack(clamp01((localTime - (splitT + 0.06)) / 0.38));
      const exOut =
        1 - easeInOutCubic(clamp01((localTime - (exitStart - 0.12)) / 0.28));
      exampleAlpha = clamp01(exIn) * clamp01(exOut);
      examplePop = clamp01(exIn);

      tx = lerp(tx, 435, focusMoveT);
      ty = lerp(ty, 445, focusMoveT);
      const focusScale = lerp(1 + namedGlow * 0.08, 0.56, focusMoveT);
      sx *= focusScale;
      sy *= focusScale;
    } else {
      namedGlow =
        smoothstep(isQuizMode ? quizRevealT : namedStart, (isQuizMode ? quizRevealT : namedStart) + 0.22, localTime) *
        (1 - smoothstep(exitStart - 0.18, exitStart, localTime));
      const focusScale = 1 + namedGlow * 0.065;
      sx *= focusScale;
      sy *= focusScale;
    }
  }

  // Entrance transforms
  if (enterT < 1) {
    if (entranceId === 'pulo_squash') {
      if (enterT < 0.48) {
        const p = enterT / 0.48;
        ty += (1 - Math.sin(p * (Math.PI / 2))) * 220;
        sx *= lerp(0.76, 0.94, p);
        sy *= lerp(1.28, 1.06, p);
      } else {
        const p = (enterT - 0.48) / 0.52;
        const wave = Math.sin(p * Math.PI * 2.5) * Math.pow(1 - p, 1.4);
        ty -= Math.max(0, Math.sin(p * Math.PI)) * 28;
        sx *= 1 + wave * 0.34;
        sy *= 1 - wave * 0.3;
      }
      alpha *= clamp01(enterT * 4.5);
    } else if (entranceId === 'balao_infla') {
      const inf = easeOutBack(clamp01(enterT / 0.85));
      const wob = Math.sin(enterT * Math.PI * 5) * (1 - enterT) * 0.15;
      sx *= (0.14 + 0.86 * inf) * (1 + wob);
      sy *= (0.14 + 0.86 * inf) * (1 - wob);
      alpha *= clamp01(enterT * 3.5);
    } else if (entranceId === 'carimbo') {
      if (enterT < 0.38) {
        const p = easeInOutCubic(enterT / 0.38);
        const s = lerp(1.85, 0.92, p);
        sx *= s;
        sy *= s;
        ty -= (1 - p) * 110;
        alpha *= clamp01(p * 2.2);
      } else {
        const p = (enterT - 0.38) / 0.62;
        const rebound = easeOutBack(p);
        sx *= lerp(0.92, 1, rebound);
        sy *= lerp(0.92, 1, rebound);
      }
    } else if (entranceId === 'origami') {
      if (enterT < 0.48) {
        const p = easeOutBack(enterT / 0.48);
        sy *= 0.08 + 0.92 * p;
        sx *= 0.42;
      } else {
        const p = easeOutBack((enterT - 0.48) / 0.52);
        sx *= 0.42 + 0.58 * p;
      }
      alpha *= clamp01(enterT * 4);
    }
  }

  // Continuous Idle Animations (12 total)
  if (idleId === 'respiracao') {
    const breath = Math.sin(localTime * 2.5);
    sx *= 1 + breath * 0.028;
    sy *= 1 - breath * 0.024;
    ty += breath * 5;
  } else if (idleId === 'rede') {
    const swing = Math.sin(localTime * 2.2);
    rot += swing * 0.085;
    tx += swing * 24 * lerp(1, 0.5, focusMoveT);
    ty += Math.abs(Math.cos(localTime * 2.2)) * 10 - 5;
  } else if (idleId === 'flutuacao') {
    ty += Math.sin(localTime * 2.0) * 22;
    tx += Math.cos(localTime * 1.2) * 14 * lerp(1, 0.5, focusMoveT);
    rot += Math.sin(localTime * 1.5) * 0.04;
  } else if (idleId === 'gelatina') {
    const jelly = Math.sin(localTime * 5.2);
    sx *= 1 + jelly * 0.068;
    sy *= 1 - jelly * 0.065;
    skewX = Math.cos(localTime * 5.2) * 0.055;
    ty -= Math.abs(Math.sin(localTime * 2.6)) * 12;
  } else if (idleId === 'pulo_continuo') {
    const phase = (localTime * 1.45) % 1;
    const arc = Math.sin(phase * Math.PI);
    const squash =
      phase < 0.14
        ? 1 - phase / 0.14
        : phase > 0.86
          ? (phase - 0.86) / 0.14
          : 0;
    ty -= arc * 88;
    sx *= 1 + squash * 0.18 - arc * 0.07;
    sy *= 1 - squash * 0.16 + arc * 0.08;
  } else if (idleId === 'confete_letras') {
    ty += Math.sin(localTime * 3.0) * 14;
    rot += Math.sin(localTime * 2.2) * 0.045;
  } else if (idleId === 'danca_musical') {
    const beat = localTime * 4.4;
    tx += Math.sin(beat * 0.5) * 26 * lerp(1, 0.5, focusMoveT);
    ty -= Math.abs(Math.sin(beat)) * 24;
    rot += Math.sin(beat * 0.5) * 0.09;
    sx *= 1 + Math.cos(beat * 2) * 0.042;
    sy *= 1 - Math.cos(beat * 2) * 0.042;
  } else if (idleId === 'giro_alegre') {
    const cyc = (localTime % 2.1) / 2.1;
    if (cyc > 0.26 && cyc < 0.72) {
      const sp = easeInOutCubic((cyc - 0.26) / 0.46);
      rot += sp * Math.PI * 2;
      ty -= Math.sin(sp * Math.PI) * 44;
    } else {
      ty += Math.sin(localTime * 2.4) * 8;
    }
  } else if (idleId === 'soletrando_letras') {
    ty += Math.sin(localTime * 3.4) * 10;
    rot += Math.sin(localTime * 1.9) * 0.03;
  } else {
    // olhinhos, piscadinha, brilho have a gentle lively bob
    ty += Math.sin(localTime * 2.3) * 8;
    rot += Math.sin(localTime * 1.7) * 0.025;
  }

  // Exit transforms
  const doorCenterX = tx + 115 * sx;
  const doorCenterY = ty;
  if (exitProg > 0) {
    if (exitId === 'baloes') {
      ty -= Math.pow(exitProg, 1.55) * 980;
      tx += Math.sin(exitProg * 6) * 32;
      rot += Math.sin(exitProg * 8) * 0.09;
    } else if (exitId === 'estrelas') {
      const shrink = 1 - easeInOutCubic(exitProg) * 0.72;
      sx *= shrink;
      sy *= shrink;
      rot += exitProg * 0.55;
      alpha *= 1 - clamp01((exitProg - 0.12) / 0.75);
    } else if (exitId === 'sorvete') {
      const melt = easeInOutCubic(exitProg);
      sy *= 1 - melt * 0.78;
      sx *= 1 + melt * 0.45;
      ty += melt * 145;
      alpha *= 1 - clamp01((exitProg - 0.78) / 0.22);
    } else if (exitId === 'portinha') {
      const walk = easeInOutCubic(clamp01((exitProg - 0.2) / 0.55));
      tx = lerp(tx, doorCenterX, walk);
      ty = lerp(ty, doorCenterY + 18, walk);
      const shrink = lerp(1, 0.1, walk);
      sx *= shrink;
      sy *= shrink;
      alpha *= 1 - clamp01((exitProg - 0.55) / 0.25);
    }
  }

  const isDarkScene =
    scene.backdrop === 'neon' ||
    scene.backdrop === 'aurora' ||
    scene.backdrop === 'synthwave';

  // Floating mini letter confetti layer
  if (idleId === 'confete_letras' && localTime > enterDur * 0.4 && exitProg < 0.7) {
    drawMiniLetterConfetti(ctx, scene, localTime, isDarkScene);
  }

  // Draw Named Spotlight Glow behind letter
  if (namedGlow > 0.01 && isQuizRevealed) {
    drawNamedSpotlight(ctx, tx, ty, namedGlow, localTime, scene.letter.accent);
  }

  // Draw Illustrated Example Showcase when letter shrinks to corner
  if (exampleAlpha > 0.01 && settings.showWordCards) {
    drawExampleShowcase(
      ctx,
      scene,
      exampleAlpha,
      examplePop,
      localTime,
      spellProgress,
      isQuizMode && !isQuizRevealed
    );
  }

  // Magic Door exit portal (drawn behind entering letter)
  if (exitProg > 0 && exitId === 'portinha' && isQuizRevealed) {
    drawMagicDoor(
      ctx,
      doorCenterX,
      doorCenterY,
      scene.scaleFactor * lerp(1, 0.72, focusMoveT),
      exitProg,
      scene
    );
  }

  // Ground shadow
  if (scene.backdrop !== 'nuvens' && exitId !== 'sorvete') {
    ctx.save();
    ctx.globalAlpha = (isDarkScene ? 0.24 : 0.16) * alpha;
    ctx.fillStyle = isDarkScene ? scene.letter.accent : '#1b2b1d';
    const shadowY = lerp(VIDEO_HEIGHT * 0.78, 650, focusMoveT);
    ctx.beginPath();
    ctx.ellipse(tx, shadowY, 200 * sx, 22 * sy, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Melting ice cream puddle under letter
  if (exitProg > 0 && exitId === 'sorvete' && isQuizRevealed) {
    drawIceCreamPuddle(
      ctx,
      tx,
      ty,
      scene.scaleFactor * lerp(1, 0.56, focusMoveT),
      exitProg,
      scene
    );
  }

  if (isQuizMode && !isQuizRevealed) {
    drawMysteryLetterCard(ctx, tx, ty, sx, localTime, scene, alpha);
  } else {
    // Draw cached letter bitmap with all active effects
    const bitmap =
      bitmapMap.get(scene.id) ?? getCachedLetterCanvas(scene.letter, 760, false);
    if (bitmap) {
      const baseW = 680;
      const baseH = (bitmap.height / bitmap.width) * baseW;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(tx, ty);
      ctx.rotate(rot);
      ctx.transform(
        sx * quizRevealPop,
        0,
        skewX * sy * quizRevealPop,
        sy * quizRevealPop,
        0,
        0
      );

      if (!isQuizMode && enterT < 1 && entranceId === 'desenho') {
        drawHandDrawnEntrance(ctx, scene, bitmap, baseW, baseH, enterT, isDarkScene);
      } else if (!isQuizMode && enterT < 1 && entranceId === 'montagem') {
        drawAssemblyPieces(ctx, bitmap, baseW, baseH, enterT);
      } else if (idleId === 'brilho') {
        drawBitmapWithSheen(ctx, bitmap, baseW, baseH, localTime);
      } else {
        ctx.drawImage(bitmap, -baseW / 2, -baseH / 2, baseW, baseH);
      }

      // Origami fold line highlight while unfolding
      if (!isQuizMode && enterT < 0.95 && entranceId === 'origami') {
        ctx.save();
        ctx.globalAlpha *= (1 - enterT) * 0.55;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.moveTo(-baseW * 0.42, 0);
        ctx.lineTo(baseW * 0.42, 0);
        ctx.moveTo(0, -baseH * 0.42);
        ctx.lineTo(0, baseH * 0.42);
        ctx.stroke();
        ctx.restore();
      }

      // Dynamic eye animations (tracking / blinking)
      if (
        (idleId === 'olhinhos' || idleId === 'piscadinha') &&
        enterT > 0.72 &&
        exitProg < 0.75
      ) {
        drawDynamicEyesOverlay(
          ctx,
          scene,
          baseW,
          baseH,
          idleId,
          localTime,
          exampleAlpha
        );
      }

      ctx.restore();
    }
  }

  // Quiz reveal star burst
  if (isQuizMode && localTime >= quizRevealT && localTime < quizRevealT + 0.65) {
    const burstProg = clamp01((localTime - quizRevealT) / 0.65);
    drawStampStars(ctx, tx, ty, 0.35 + burstProg * 0.64, sx, scene);
  }

  // Carimbo burst stars
  if (!isQuizMode && enterT < 1 && entranceId === 'carimbo') {
    drawStampStars(ctx, tx, ty, enterT, sx, scene);
  }

  // Exit balloons lifting letter
  if (exitProg > 0 && exitId === 'baloes') {
    drawExitBalloons(ctx, tx, ty, sx, exitProg, scene);
  }

  // Exit stars burst dissolve
  if (exitProg > 0 && exitId === 'estrelas') {
    drawExitStarsDissolve(
      ctx,
      tx,
      ty,
      scene.scaleFactor * lerp(1, 0.65, focusMoveT),
      exitProg,
      scene
    );
  }

  // Musical notes floating while singing/dancing
  if (localTime > enterDur * 0.7 && localTime < exitStart) {
    const noteCount =
      settings.orderMode === 'abc_cantado' || idleId === 'danca_musical' ? 5 : 3;
    drawMusicNotes(
      ctx,
      tx,
      ty - 90 * sy,
      localTime,
      isDarkScene
        ? mixColor(scene.letter.accent, '#ffffff', 0.45)
        : mixColor(scene.letter.body, '#2c7a73', 0.3),
      noteCount
    );
  }

  // Standalone bottom spelling strip if showWordCards is enabled and focusChoreography is off
  if (
    settings.showWordCards &&
    !settings.focusChoreography &&
    spellProgress !== undefined &&
    localTime > enterDur * 0.65 &&
    exitProg < 0.65 &&
    isQuizRevealed
  ) {
    drawSpelledWord(
      ctx,
      activeWord,
      spellProgress,
      VIDEO_WIDTH * 0.5,
      890,
      scene.letter.body,
      scene.letter.accent,
      720
    );
  }

  // Mode HUD banner (Vogais / ABC Cantado / ABC dos Animais / Qual é a letra / Soletrando)
  drawModeHud(ctx, scene, settings, localTime, dur, activeWord);

  // 3. Kids Channel Educational Label
  if (settings.showWordCards && settings.showLabels) {
    const styleName = STYLES.find((s) => s.id === scene.letter.style)?.n ?? scene.letter.style;
    const labelAlpha = Math.min(clamp01(localTime / 0.3), clamp01((dur - localTime) / 0.3));

    ctx.save();
    ctx.globalAlpha = labelAlpha;
    const cardX = 84;
    const cardY = 824;
    const cardW = 540;
    const cardH = 156;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 28);
    ctx.fill();

    ctx.strokeStyle = 'rgba(35, 43, 40, 0.1)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = scene.letter.body;
    ctx.beginPath();
    ctx.roundRect(cardX + 24, cardY + 26, 104, 104, 22);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 66px "Bricolage Grotesque", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isQuizRevealed ? letterDef.id : '?', cardX + 76, cardY + 80);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1e2623';
    ctx.font = '700 42px "Bricolage Grotesque", sans-serif';
    ctx.fillText(
      isQuizRevealed ? `${letterDef.id} de ${activeWord}` : 'Qual é a letra?',
      cardX + 150,
      cardY + 58
    );

    ctx.fillStyle = '#56645e';
    ctx.font = '500 25px "DM Sans", sans-serif';
    ctx.fillText(
      isQuizRevealed
        ? `${letterDef.nome} · ${scene.letter.paletteName} · ${styleName}`
        : `Observe a pista e tente adivinhar · ${styleName}`,
      cardX + 150,
      cardY + 106
    );
    ctx.restore();
  }

  // 4. Optional top-right A-Z counter + bottom progress bar
  if (settings.showProgressBar) {
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    ctx.roundRect(VIDEO_WIDTH - 248, 52, 174, 56, 14);
    ctx.fill();
    ctx.fillStyle = '#1e2623';
    ctx.font = '600 25px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      `${isQuizRevealed ? scene.letter.letter : '?'} · ${sceneIndex + 1}/${scenes.length}`,
      VIDEO_WIDTH - 161,
      81
    );

    const progress = totalDur > 0 ? clampedTime / totalDur : 0;
    ctx.fillStyle = 'rgba(30, 38, 35, 0.14)';
    ctx.fillRect(0, VIDEO_HEIGHT - 12, VIDEO_WIDTH, 12);
    ctx.fillStyle = scene.letter.body;
    ctx.fillRect(0, VIDEO_HEIGHT - 12, VIDEO_WIDTH * progress, 12);
    ctx.restore();
  }
}

export interface ExportResult {
  blob: Blob;
  mimeType: string;
  extension: string;
}

export async function exportSequenceToVideo(params: {
  scenes: SceneItem[];
  bitmapMap: Map<string, HTMLCanvasElement>;
  settings: SequenceSettings;
  audioEngine: KidsAudioEngine;
  onProgress: (elapsedSec: number, totalSec: number) => void;
  signal: AbortSignal;
}): Promise<ExportResult> {
  const { scenes, bitmapMap, settings, audioEngine, onProgress, signal } = params;
  const totalSec = scenes.reduce((s, item) => s + item.durationSec, 0);

  const canvas = document.createElement('canvas');
  canvas.width = VIDEO_WIDTH;
  canvas.height = VIDEO_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Contexto 2D indisponível neste navegador.');
  }

  for (const scene of scenes) {
    if (signal.aborted) {
      throw new DOMException('Exportação cancelada', 'AbortError');
    }
    if (!bitmapMap.has(scene.id)) {
      const cv = await renderLetterToCanvas(scene.letter, 760, false, true);
      bitmapMap.set(scene.id, cv);
    }
  }

  renderFrameToCanvas(ctx, scenes, bitmapMap, 0, settings);

  const videoStream = canvas.captureStream(30);
  const combinedStream = new MediaStream();
  videoStream.getVideoTracks().forEach((track) => combinedStream.addTrack(track));

  if (settings.enableAudio) {
    const audioStream = audioEngine.getExportStream();
    if (audioStream) {
      audioStream.getAudioTracks().forEach((track) => combinedStream.addTrack(track));
    }
  }

  const candidates = [
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm;codecs=vp9',
    'video/webm',
    'video/mp4',
  ];
  const mimeType =
    candidates.find((t) => MediaRecorder.isTypeSupported(t)) || 'video/webm';

  const recorder = new MediaRecorder(combinedStream, {
    mimeType,
    videoBitsPerSecond: 6_500_000,
  });

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  const stopped = new Promise<ExportResult>((resolve, reject) => {
    recorder.onstop = () => {
      if (signal.aborted) {
        reject(new DOMException('Exportação cancelada', 'AbortError'));
        return;
      }
      const extension = mimeType.includes('mp4') ? 'mp4' : 'webm';
      resolve({
        blob: new Blob(chunks, { type: mimeType }),
        mimeType,
        extension,
      });
    };
    recorder.onerror = () => reject(new Error('Falha durante a gravação do vídeo.'));
  });

  recorder.start(250);

  const startMs = performance.now();
  let lastBeat = -1;
  let lastSceneIdx = -1;

  await new Promise<void>((resolve, reject) => {
    let rafId = 0;

    const cleanup = () => {
      cancelAnimationFrame(rafId);
      signal.removeEventListener('abort', onAbort);
    };

    const onAbort = () => {
      cleanup();
      if (recorder.state !== 'inactive') recorder.stop();
      reject(new DOMException('Exportação cancelada', 'AbortError'));
    };

    signal.addEventListener('abort', onAbort);

    let lastProgressReportMs = 0;

    const tick = () => {
      if (signal.aborted) return;
      const now = performance.now();
      const elapsed = (now - startMs) / 1000;
      const clamped = Math.min(elapsed, totalSec);

      renderFrameToCanvas(ctx, scenes, bitmapMap, clamped, settings);
      if (now - lastProgressReportMs >= 120 || clamped >= totalSec) {
        lastProgressReportMs = now;
        onProgress(clamped, totalSec);
      }

      if (settings.enableAudio) {
        const beat = Math.floor(clamped * 2);
        if (beat !== lastBeat && clamped < totalSec) {
          lastBeat = beat;
          audioEngine.playMarimbaStep(beat);
        }

        let accum = 0;
        let currentIdx = 0;
        for (let i = 0; i < scenes.length; i++) {
          if (clamped < accum + scenes[i].durationSec) {
            currentIdx = i;
            break;
          }
          accum += scenes[i].durationSec;
        }
        if (currentIdx !== lastSceneIdx && clamped < totalSec) {
          lastSceneIdx = currentIdx;
          audioEngine.playLetterChime(scenes[currentIdx].letter.letter);
        }
      }

      if (elapsed >= totalSec) {
        cleanup();
        setTimeout(() => {
          if (recorder.state !== 'inactive') recorder.stop();
          resolve();
        }, 120);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
  });

  return stopped;
}

export function formatTimecode(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}
