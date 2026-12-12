import {
  LETTERS,
  STYLES,
  getCachedLetterCanvas,
  mixColor,
  renderLetterToCanvas,
} from './letterEngine';
import type { KidsAudioEngine } from './audioEngine';
import type {
  SceneItem,
  SequenceSettings,
  TransitionStyle,
} from '../types/studio';

export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;

const easeOutBack = (t: number): number => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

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

    // Perspective neon grid floor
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

    // Glowing neon rings & bokeh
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

    // Floating neon light pills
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

    // Drafting grid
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

    // Warm workbench floor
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

    // Twinkling stars
    for (let i = 0; i < 36; i++) {
      const sx = (i * 197 + 60) % VIDEO_WIDTH;
      const sy = (i * 89 + 40) % 580;
      const tw = 0.45 + 0.55 * Math.sin(globalTime * 2.1 + i);
      ctx.fillStyle = `rgba(255, 250, 214, ${tw.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.5 + (i % 3) * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Flowing Aurora ribbons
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

    // Snowy mountains silhouette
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

    // Subtle pastel polka-dots
    ctx.fillStyle = 'rgba(225, 168, 178, 0.25)';
    for (let y = 80; y < VIDEO_HEIGHT - 80; y += 110) {
      for (let x = 80; x < VIDEO_WIDTH - 40; x += 130) {
        ctx.beginPath();
        ctx.arc(x + ((y / 110) % 2 ? 55 : 0), y, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Scalloped lace top & bottom borders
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

    // Cel-shaded comic sun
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

    // Comic outlined clouds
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

    // Bold comic green hills with dark ink outlines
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

    // Giant striped retro sun
    ctx.save();
    const sunGrad = ctx.createLinearGradient(0, 180, 0, 620);
    sunGrad.addColorStop(0, '#ffe600');
    sunGrad.addColorStop(0.55, '#ff7b29');
    sunGrad.addColorStop(1, '#ff2e93');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(960, 460, 250, 0, Math.PI * 2);
    ctx.fill();
    // Sun horizontal cutouts
    ctx.fillStyle = '#4c0f66';
    for (let y = 470; y < 710; y += 34) {
      const h = 6 + (y - 470) * 0.05;
      ctx.fillRect(700, y, 520, h);
    }
    ctx.restore();

    // Distant purple mountain ridge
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

    // Scrolling magenta neon grid floor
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

    // Pop Art sunburst rays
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

    // Ben-Day halftone dots
    ctx.fillStyle = 'rgba(234, 88, 12, 0.22)';
    for (let y = 40; y < VIDEO_HEIGHT; y += 64) {
      for (let x = 40; x < VIDEO_WIDTH; x += 64) {
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Bold comic framing corners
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
  color: string
) {
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const phase = (localTime * 0.7 + i * 0.33) % 1;
    const x = cx + 225 + i * 48 + Math.sin(phase * Math.PI * 2) * 18;
    const y = cy - 90 - phase * 125;
    const alpha = Math.sin(phase * Math.PI) * 0.85;
    ctx.fillStyle = color;
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.beginPath();
    ctx.ellipse(x, y, 11, 8, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + 8, y - 34, 4, 34);
    ctx.fillRect(x + 8, y - 34, 16, 7);
  }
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

  // 1. Animated Backdrop
  drawBackdrop(ctx, scene, elapsedSec);

  // 2. Letter entrance/exit/idle transform
  const enterT = clamp01(localTime / 0.5);
  const exitT = clamp01((dur - localTime) / 0.4);
  const trans: TransitionStyle = settings.transitionStyle;

  let tx = VIDEO_WIDTH * 0.5;
  let ty = VIDEO_HEIGHT * 0.48 + scene.yOffset;
  let scale = 1 * scene.scaleFactor;
  let rot = 0;
  let alpha = 1;

  if (trans === 'pulo') {
    const popIn = easeOutBack(enterT);
    const popOut = easeInOutCubic(exitT);
    scale *= popIn * (0.25 + 0.75 * popOut);
    alpha = Math.min(clamp01(enterT * 2.5), exitT);
    ty += (1 - popIn) * 140;
  } else if (trans === 'deslize') {
    const inEase = easeInOutCubic(enterT);
    const outEase = easeInOutCubic(exitT);
    tx += (inEase - 1) * 760 + (1 - outEase) * 760;
    ty -= Math.sin(enterT * Math.PI) * 70 + Math.sin((1 - exitT) * Math.PI) * 55;
    alpha = Math.min(clamp01(enterT * 2), clamp01(exitT * 2));
  } else {
    const inEase = easeInOutCubic(enterT);
    const outEase = easeInOutCubic(exitT);
    scale *= 0.82 + 0.18 * inEase * outEase;
    alpha = Math.min(inEase, outEase);
  }

  // Cheerful dancing bounce
  if (scene.animation === 'alegre') {
    const hop = Math.abs(Math.sin(localTime * 4.2));
    ty -= hop * 24;
    rot = Math.sin(localTime * 2.6) * 0.05;
    scale *= 1 + Math.sin(localTime * 4.2) * 0.03;
  } else if (scene.animation === 'passeio') {
    tx += Math.sin(localTime * 1.6) * 48;
    ty -= Math.abs(Math.sin(localTime * 3.4)) * 16;
    rot = Math.cos(localTime * 1.6) * 0.055;
  } else {
    ty += Math.sin(localTime * 2.4) * 12;
    rot = Math.sin(localTime * 1.9) * 0.035;
  }

  const isDarkScene =
    scene.backdrop === 'neon' ||
    scene.backdrop === 'aurora' ||
    scene.backdrop === 'synthwave';

  // Ground shadow or neon reflection under letter
  if (scene.backdrop !== 'nuvens') {
    ctx.save();
    ctx.globalAlpha = (isDarkScene ? 0.24 : 0.16) * alpha;
    ctx.fillStyle = isDarkScene ? scene.letter.accent : '#1b2b1d';
    ctx.beginPath();
    ctx.ellipse(tx, VIDEO_HEIGHT * 0.78, 210 * scale, 24 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Draw cached letter bitmap
  const bitmap =
    bitmapMap.get(scene.id) ?? getCachedLetterCanvas(scene.letter, 760, false);
  if (bitmap) {
    const targetW = 680 * scale;
    const targetH = (bitmap.height / bitmap.width) * targetW;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(tx, ty);
    ctx.rotate(rot);
    ctx.drawImage(bitmap, -targetW / 2, -targetH / 2, targetW, targetH);
    ctx.restore();
  }

  // Musical notes floating while singing/dancing
  if (localTime > 0.3 && localTime < dur - 0.3) {
    drawMusicNotes(
      ctx,
      tx,
      ty - 100,
      localTime,
      isDarkScene
        ? mixColor(scene.letter.accent, '#ffffff', 0.45)
        : mixColor(scene.letter.body, '#2c7a73', 0.3)
    );
  }

  // 3. Kids Channel Educational Label
  if (settings.showLabels) {
    const letterDef = LETTERS[scene.letter.letter];
    const styleName = STYLES.find((s) => s.id === scene.letter.style)?.n ?? scene.letter.style;
    const labelAlpha = Math.min(clamp01(localTime / 0.3), clamp01((dur - localTime) / 0.3));

    ctx.save();
    ctx.globalAlpha = labelAlpha;
    const cardX = 84;
    const cardY = 824;
    const cardW = 520;
    const cardH = 156;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 28);
    ctx.fill();

    ctx.strokeStyle = 'rgba(35, 43, 40, 0.1)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Letter badge square
    ctx.fillStyle = scene.letter.body;
    ctx.beginPath();
    ctx.roundRect(cardX + 24, cardY + 26, 104, 104, 22);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 66px "Bricolage Grotesque", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letterDef.id, cardX + 76, cardY + 80);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1e2623';
    ctx.font = '700 44px "Bricolage Grotesque", sans-serif';
    ctx.fillText(`${letterDef.id} de ${letterDef.exemplo}`, cardX + 150, cardY + 58);

    ctx.fillStyle = '#56645e';
    ctx.font = '500 25px "DM Sans", sans-serif';
    ctx.fillText(
      `${letterDef.nome} · ${scene.letter.paletteName} · ${styleName}`,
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
      `${scene.letter.letter} · ${sceneIndex + 1}/${scenes.length}`,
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
