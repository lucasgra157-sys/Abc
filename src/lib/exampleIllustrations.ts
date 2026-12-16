import { drawExtraWordIllustration } from './extraWordIllustrations';
import type { LetterId } from '../types/studio';

export function drawWordIllustration(
  ctx: CanvasRenderingContext2D,
  letter: LetterId,
  cx: number,
  cy: number,
  radius: number,
  t: number,
  word?: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = radius / 100;
  ctx.scale(s, s);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const ink = '#1e2623';

  if (word && drawExtraWordIllustration(ctx, word, t, ink)) {
    ctx.restore();
    return;
  }

  switch (letter) {
    case 'A': {
      // Abelha
      const flap = Math.sin(t * 22) * 0.16;
      ctx.save();
      ctx.rotate(-0.35 + flap);
      ctx.fillStyle = 'rgba(224,242,254,0.92)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(-18, -38, 22, 32, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.rotate(0.2 - flap);
      ctx.fillStyle = 'rgba(224,242,254,0.92)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(20, -34, 20, 28, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(0, 8, 52, 38, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = ink;
      ctx.fillRect(-16, -26, 12, 68);
      ctx.fillRect(6, -26, 12, 68);
      ctx.beginPath();
      ctx.moveTo(50, 8);
      ctx.lineTo(68, 8);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-28, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-29, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'B': {
      // Bola colorida
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, 68, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 72, -0.5, 1.1);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 72, 1.1, 2.7);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 72, 2.7, 4.3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.beginPath();
      ctx.arc(0, 0, 68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'C': {
      // Casa
      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.fillRect(28, -68, 20, 36);
      ctx.strokeRect(28, -68, 20, 36);

      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(-52, -10, 104, 72);
      ctx.strokeRect(-52, -10, 104, 72);

      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(-66, -8);
      ctx.lineTo(0, -68);
      ctx.lineTo(66, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#92400e';
      ctx.fillRect(-14, 22, 28, 40);
      ctx.strokeRect(-14, 22, 28, 40);

      ctx.fillStyle = '#7dd3fc';
      ctx.fillRect(-42, 6, 20, 20);
      ctx.strokeRect(-42, 6, 20, 20);
      ctx.fillRect(22, 6, 20, 20);
      ctx.strokeRect(22, 6, 20, 20);
      break;
    }

    case 'D': {
      // Dado
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(-58, -58, 116, 116, 22);
      ctx.fill();
      ctx.stroke();
      const pips = [
        [-28, -28],
        [28, -28],
        [0, 0],
        [-28, 28],
        [28, 28],
      ];
      for (const [px, py] of pips) {
        ctx.fillStyle = px === 0 ? '#ef4444' : '#1d4ed8';
        ctx.beginPath();
        ctx.arc(px, py, 11, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'E': {
      // Elefante
      ctx.fillStyle = '#93c5fd';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-52, -6, 30, 44, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(52, -6, 30, 44, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#bfdbfe';
      ctx.beginPath();
      ctx.arc(0, -10, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-10, 10);
      ctx.quadraticCurveTo(-8, 56, 22, 54);
      ctx.quadraticCurveTo(34, 54, 30, 42);
      ctx.quadraticCurveTo(14, 42, 12, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-16, -16, 6, 0, Math.PI * 2);
      ctx.arc(16, -16, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'F': {
      // Flor
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.lineTo(0, 72);
      ctx.stroke();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(22, 46, 18, 9, -0.5, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.translate(0, -14);
        ctx.rotate((i * Math.PI) / 3 + t * 0.25);
        ctx.fillStyle = i % 2 === 0 ? '#f472b6' : '#fb7185';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(0, -32, 16, 24, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, -14, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'G': {
      // Gato
      ctx.fillStyle = '#fdba74';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-46, -18);
      ctx.lineTo(-54, -64);
      ctx.lineTo(-14, -44);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(46, -18);
      ctx.lineTo(54, -64);
      ctx.lineTo(14, -44);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 4, 54, 46, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-18, -4, 6, 0, Math.PI * 2);
      ctx.arc(18, -4, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.moveTo(-8, 10);
      ctx.lineTo(8, 10);
      ctx.lineTo(0, 18);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-30, 8);
      ctx.lineTo(-64, 4);
      ctx.moveTo(-30, 16);
      ctx.lineTo(-64, 20);
      ctx.moveTo(30, 8);
      ctx.lineTo(64, 4);
      ctx.moveTo(30, 16);
      ctx.lineTo(64, 20);
      ctx.stroke();
      break;
    }

    case 'H': {
      // Hipopótamo
      ctx.fillStyle = '#c4b5fd';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-34, -44, 14, 0, Math.PI * 2);
      ctx.arc(34, -44, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, -10, 48, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ddd6fe';
      ctx.beginPath();
      ctx.ellipse(0, 22, 54, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-18, -22, 6, 0, Math.PI * 2);
      ctx.arc(18, -22, 6, 0, Math.PI * 2);
      ctx.arc(-20, 14, 5, 0, Math.PI * 2);
      ctx.arc(20, 14, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'I': {
      // Ilha
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.ellipse(0, 50, 74, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fcd34d';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 38, 56, 22, 0, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(0, 26);
      ctx.quadraticCurveTo(-8, -14, 12, -38);
      ctx.stroke();

      ctx.fillStyle = '#22c55e';
      for (const ang of [-2.4, -1.6, -0.7, 0.2]) {
        ctx.save();
        ctx.translate(12, -38);
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.ellipse(22, 0, 24, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      break;
    }

    case 'J': {
      // Jacaré
      ctx.fillStyle = '#4ade80';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(-62, -16, 124, 52, 26);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-24, -22, 16, 0, Math.PI * 2);
      ctx.arc(12, -22, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-24, -22, 9, 0, Math.PI * 2);
      ctx.arc(12, -22, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-22, -22, 4, 0, Math.PI * 2);
      ctx.arc(14, -22, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-40, 14);
      ctx.lineTo(44, 14);
      ctx.stroke();
      break;
    }

    case 'K': {
      // Kiwi
      ctx.fillStyle = '#92400e';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, 64, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#84cc16';
      ctx.beginPath();
      ctx.arc(0, 0, 54, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ecfccb';
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI * 2) / 12;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 32, Math.sin(a) * 32, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'L': {
      // Leão
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4;
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI * 2) / 12;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 44, Math.sin(a) * 44, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(0, 0, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-14, -8, 5.5, 0, Math.PI * 2);
      ctx.arc(14, -8, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-10, 12);
      ctx.quadraticCurveTo(0, 22, 10, 12);
      ctx.stroke();
      break;
    }

    case 'M': {
      // Macaco
      ctx.fillStyle = '#a16207';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-50, -6, 18, 0, Math.PI * 2);
      ctx.arc(50, -6, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 48, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.ellipse(0, 14, 34, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-16, -10, 5.5, 0, Math.PI * 2);
      ctx.arc(16, -10, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 12, 14, 0.2, Math.PI - 0.2);
      ctx.stroke();
      break;
    }

    case 'N': {
      // Navio
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-58, 16);
      ctx.lineTo(58, 16);
      ctx.lineTo(40, 50);
      ctx.lineTo(-40, 50);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, 16);
      ctx.lineTo(0, -62);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(4, -58);
      ctx.lineTo(48, 6);
      ctx.lineTo(4, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'O': {
      // Ovelha
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI * 2) / 8;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 34, Math.sin(a) * 30, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fill();
      ctx.fillStyle = '#1f2937';
      ctx.beginPath();
      ctx.ellipse(0, 6, 26, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-9, -2, 4.5, 0, Math.PI * 2);
      ctx.arc(9, -2, 4.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'P': {
      // Pato
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-6, 24, 48, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(20, -22, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.ellipse(50, -18, 18, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(26, -28, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'Q': {
      // Queijo
      ctx.fillStyle = '#fbbf24';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-58, 38);
      ctx.lineTo(58, 38);
      ctx.lineTo(28, -46);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.arc(-10, 18, 9, 0, Math.PI * 2);
      ctx.arc(24, 16, 7, 0, Math.PI * 2);
      ctx.arc(14, -10, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'R': {
      // Rato
      ctx.fillStyle = '#cbd5e1';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-34, -34, 22, 0, Math.PI * 2);
      ctx.arc(34, -34, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fda4af';
      ctx.beginPath();
      ctx.arc(-34, -34, 12, 0, Math.PI * 2);
      ctx.arc(34, -34, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.ellipse(0, 10, 42, 36, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.arc(0, 22, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-14, 0, 5, 0, Math.PI * 2);
      ctx.arc(14, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'S': {
      // Sol
      ctx.save();
      ctx.rotate(t * 0.4);
      ctx.fillStyle = '#fb923c';
      for (let i = 0; i < 12; i++) {
        ctx.rotate((Math.PI * 2) / 12);
        ctx.beginPath();
        ctx.moveTo(-10, -48);
        ctx.lineTo(10, -48);
        ctx.lineTo(0, -72);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-14, -8, 5, 0, Math.PI * 2);
      ctx.arc(14, -8, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 4, 14, 0.2, Math.PI - 0.2);
      ctx.stroke();
      break;
    }

    case 'T': {
      // Tartaruga
      ctx.fillStyle = '#86efac';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(52, 4, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(-6, 18, 50, 38, 0, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(58, 0, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'U': {
      // Uva
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, -64);
      ctx.lineTo(0, -34);
      ctx.stroke();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(18, -48, 16, 8, -0.4, 0, Math.PI * 2);
      ctx.fill();

      const grapes = [
        [-22, -20],
        [0, -20],
        [22, -20],
        [-12, 4],
        [12, 4],
        [0, 28],
      ];
      for (const [gx, gy] of grapes) {
        ctx.fillStyle = '#9333ea';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(gx, gy, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      break;
    }

    case 'V': {
      // Vaca
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(-20, -22, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fda4af';
      ctx.beginPath();
      ctx.ellipse(0, 22, 34, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-14, -6, 5, 0, Math.PI * 2);
      ctx.arc(14, -6, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'W': {
      // Waffle
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(-52, -52, 104, 104, 18);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#b45309';
      for (let gx = -36; gx <= 16; gx += 26) {
        for (let gy = -36; gy <= 16; gy += 26) {
          ctx.fillRect(gx, gy, 18, 18);
        }
      }
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-16, -16, 32, 32);
      break;
    }

    case 'X': {
      // Xícara
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(42, 8, 18, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(-44, -20, 84, 64, [6, 6, 34, 34]);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-14, -34);
      ctx.quadraticCurveTo(-22, -50, -10, -64);
      ctx.moveTo(14, -34);
      ctx.quadraticCurveTo(6, -50, 18, -64);
      ctx.stroke();
      break;
    }

    case 'Y': {
      // Yoga (estrela calma meditando)
      ctx.fillStyle = '#a855f7';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, -34, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(-42, 40);
      ctx.lineTo(42, 40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 6, 64 + Math.sin(t * 3) * 4, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'Z': {
      // Zebra
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(0, 4, 42, 52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = ink;
      ctx.fillRect(-46, -34, 36, 10);
      ctx.fillRect(10, -18, 36, 10);
      ctx.fillRect(-46, 0, 36, 10);
      ctx.restore();
      ctx.beginPath();
      ctx.ellipse(0, 4, 42, 52, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-14, -6, 5, 0, Math.PI * 2);
      ctx.arc(14, -6, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }

  ctx.restore();
}
