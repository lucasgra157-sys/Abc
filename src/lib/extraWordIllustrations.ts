export function drawExtraWordIllustration(
  ctx: CanvasRenderingContext2D,
  word: string,
  t: number,
  ink: string
): boolean {
  const bob = Math.sin(t * 3.5) * 4;

  switch (word) {
    case 'Arara': {
      // Arara azul/vermelha brasileira
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-6, 10, 38, 46, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.ellipse(-28, 18, 20, 34, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(16, -24, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(22, -26, 13, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(24, -27, 4, 0, Math.PI * 2);
      ctx.fill();

      // Bico curvo
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(34, -28);
      ctx.quadraticCurveTo(64, -22, 54, -2);
      ctx.lineTo(34, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      return true;
    }

    case 'Avião': {
      ctx.save();
      ctx.translate(0, bob);
      ctx.rotate(-0.12);
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      // Wings
      ctx.beginPath();
      ctx.moveTo(-12, -8);
      ctx.lineTo(-28, -52);
      ctx.lineTo(6, -52);
      ctx.lineTo(20, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-12, 10);
      ctx.lineTo(-24, 48);
      ctx.lineTo(8, 48);
      ctx.lineTo(18, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Fuselage
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, 0, 56, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(-48, 0);
      ctx.lineTo(-64, -28);
      ctx.lineTo(-42, -28);
      ctx.lineTo(-34, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#bae6fd';
      ctx.beginPath();
      ctx.arc(28, -4, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      return true;
    }

    case 'Boto': {
      // Boto-cor-de-rosa amazônico
      ctx.save();
      ctx.translate(0, bob);
      ctx.fillStyle = '#f9a8d4';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-4, 6, 48, 30, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Focinho alongado do boto
      ctx.beginPath();
      ctx.moveTo(36, -6);
      ctx.quadraticCurveTo(64, -2, 62, 10);
      ctx.lineTo(36, 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Cauda
      ctx.beginPath();
      ctx.moveTo(-48, 10);
      ctx.lineTo(-68, -6);
      ctx.lineTo(-64, 24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Barbatana dorsal
      ctx.beginPath();
      ctx.moveTo(-14, -22);
      ctx.quadraticCurveTo(-2, -46, 12, -20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(24, -4, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return true;
    }

    case 'Borboleta': {
      const flap = 0.8 + Math.sin(t * 10) * 0.2;
      ctx.save();
      ctx.scale(flap, 1);
      ctx.fillStyle = '#f472b6';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-28, -16, 30, 26, -0.4, 0, Math.PI * 2);
      ctx.ellipse(28, -16, 30, 26, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.ellipse(-22, 22, 22, 20, 0.3, 0, Math.PI * 2);
      ctx.ellipse(22, 22, 22, 20, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.ellipse(0, 4, 8, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-3, -28);
      ctx.quadraticCurveTo(-14, -48, -20, -44);
      ctx.moveTo(3, -28);
      ctx.quadraticCurveTo(14, -48, 20, -44);
      ctx.stroke();
      return true;
    }

    case 'Capivara': {
      // Capivara tranquila com laranja na cabeça!
      ctx.fillStyle = '#a47148';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      // Corpo fofinho
      ctx.beginPath();
      ctx.roundRect(-54, -8, 92, 60, 28);
      ctx.fill();
      ctx.stroke();
      // Cabeça retangular fofa típica da capivara
      ctx.beginPath();
      ctx.roundRect(6, -34, 52, 44, 18);
      ctx.fill();
      ctx.stroke();
      // Orelhinha
      ctx.fillStyle = '#7f5539';
      ctx.beginPath();
      ctx.ellipse(14, -34, 7, 10, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Olho zen e focinho
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(32, -16, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#582f0e';
      ctx.beginPath();
      ctx.ellipse(50, -10, 6, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Mexerica/laranja equilibrada na cabeça (meme fofo!)
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(28, -46, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(34, -58, 7, 3.5, -0.4, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Cachorro': {
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-36, -6, 14, 30, 0.25, 0, Math.PI * 2);
      ctx.ellipse(36, -6, 14, 30, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(0, 0, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.ellipse(0, 14, 24, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-14, -8, 5, 0, Math.PI * 2);
      ctx.arc(14, -8, 5, 0, Math.PI * 2);
      ctx.ellipse(0, 8, 9, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Dinossauro': {
      ctx.fillStyle = '#22c55e';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      // Placas dorsais
      ctx.fillStyle = '#facc15';
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(-32 + i * 16, -24 - (i === 1 ? 6 : 0), 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(-10, 14, 44, 32, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(14, -46, 40, 48, 18);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(38, -28, 4.5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Dromedário': {
      ctx.fillStyle = '#eab308';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      // Corcova única
      ctx.beginPath();
      ctx.ellipse(-6, -10, 38, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(-42, 8, 74, 32, 16);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(22, -36, 32, 40, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(42, -20, 4, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Ema': {
      // Ema do cerrado brasileiro
      ctx.fillStyle = '#9ca3af';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-10, 14, 42, 32, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(18, -46, 18, 56, 9);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(30, -44, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(42, -48);
      ctx.lineTo(62, -42);
      ctx.lineTo(42, -36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(34, -46, 3.8, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Estrela': {
      ctx.save();
      ctx.rotate(Math.sin(t * 2) * 0.14);
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5 - Math.PI / 2;
        const r = i % 2 === 0 ? 58 : 26;
        const x = Math.cos(ang) * r;
        const y = Math.sin(ang) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-11, -4, 4.5, 0, Math.PI * 2);
      ctx.arc(11, -4, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return true;
    }

    case 'Flamingo': {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-4, 24);
      ctx.lineTo(-4, 62);
      ctx.stroke();
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.ellipse(-6, 6, 38, 26, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(22, 6);
      ctx.quadraticCurveTo(42, -24, 18, -46);
      ctx.lineWidth = 14;
      ctx.strokeStyle = '#fb7185';
      ctx.stroke();
      ctx.lineWidth = 5;
      ctx.strokeStyle = ink;
      ctx.beginPath();
      ctx.arc(20, -46, 15, 0, Math.PI * 2);
      ctx.fillStyle = '#fb7185';
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.moveTo(32, -46);
      ctx.quadraticCurveTo(48, -44, 44, -26);
      ctx.lineTo(30, -34);
      ctx.closePath();
      ctx.fill();
      return true;
    }

    case 'Formiga': {
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-34, 12, 22, 18, 0.2, 0, Math.PI * 2);
      ctx.arc(0, 6, 16, 0, Math.PI * 2);
      ctx.arc(28, -4, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(34, -8, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(28, -24);
      ctx.lineTo(36, -42);
      ctx.moveTo(22, -24);
      ctx.lineTo(14, -40);
      ctx.stroke();
      return true;
    }

    case 'Gavião': {
      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-6, 12, 34, 42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.ellipse(-4, 20, 20, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#92400e';
      ctx.beginPath();
      ctx.arc(6, -26, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(24, -28);
      ctx.quadraticCurveTo(50, -24, 42, -8);
      ctx.lineTo(22, -16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(14, -28, 4.5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Girassol': {
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(0, 12);
      ctx.lineTo(0, 62);
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4;
      for (let i = 0; i < 12; i++) {
        ctx.save();
        ctx.translate(0, -10);
        ctx.rotate((i * Math.PI * 2) / 12 + t * 0.4);
        ctx.beginPath();
        ctx.ellipse(0, -34, 10, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.arc(0, -10, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      return true;
    }

    case 'Harpia': {
      // Harpia brasileira com topete
      ctx.fillStyle = '#64748b';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-20, -40);
      ctx.lineTo(-8, -62);
      ctx.lineTo(4, -44);
      ctx.lineTo(18, -60);
      ctx.lineTo(22, -38);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.ellipse(0, 12, 36, 42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(0, -24, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(0, -22);
      ctx.lineTo(14, -12);
      ctx.lineTo(0, -6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-10, -26, 4, 0, Math.PI * 2);
      ctx.arc(10, -26, 4, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Helicóptero': {
      ctx.save();
      ctx.translate(0, bob);
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-18, 6);
      ctx.lineTo(-60, -4);
      ctx.lineTo(-60, 10);
      ctx.lineTo(-18, 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(6, 8, 42, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#bae6fd';
      ctx.beginPath();
      ctx.arc(20, 4, 16, -Math.PI / 2, Math.PI / 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Hélice girando
      const spin = Math.cos(t * 24) * 56;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(6, -20);
      ctx.lineTo(6, -34);
      ctx.moveTo(6 - spin, -34);
      ctx.lineTo(6 + spin, -34);
      ctx.stroke();
      ctx.restore();
      return true;
    }

    case 'Irara': {
      // Irara (mustelídeo brasileiro marrom com cabeça creme)
      ctx.fillStyle = '#451a03';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-10, 14, 46, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(32, -8, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(38, -12, 4, 0, Math.PI * 2);
      ctx.arc(52, -4, 4, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Iguana': {
      ctx.fillStyle = '#22c55e';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-6, 10, 46, 26, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(34, -8, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#86efac';
      for (let i = -30; i <= 14; i += 14) {
        ctx.beginPath();
        ctx.moveTo(i, -16);
        ctx.lineTo(i + 6, -32);
        ctx.lineTo(i + 12, -16);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(40, -12, 4.5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Jabuti': {
      // Jabuti brasileiro com casco estrelado amarelo e marrom
      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-6, 18, 46, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(-22, 0, 7, 0, Math.PI * 2);
      ctx.arc(-4, -8, 8, 0, Math.PI * 2);
      ctx.arc(14, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#57534e';
      ctx.beginPath();
      ctx.arc(44, 8, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(49, 4, 3.8, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Joaninha': {
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 8, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(0, -34, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(0, 52);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-18, 4, 7, 0, Math.PI * 2);
      ctx.arc(18, 4, 7, 0, Math.PI * 2);
      ctx.arc(-14, 28, 6, 0, Math.PI * 2);
      ctx.arc(14, 28, 6, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Koala': {
      ctx.fillStyle = '#94a3b8';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-42, -16, 22, 0, Math.PI * 2);
      ctx.arc(42, -16, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.ellipse(0, 6, 11, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-18, -8, 4.5, 0, Math.PI * 2);
      ctx.arc(18, -8, 4.5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Kombi': {
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(-56, -30, 112, 66, 18);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(-54, -28, 108, 28, [16, 16, 0, 0]);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(-42, -20, 36, 16);
      ctx.fillRect(6, -20, 36, 16);
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-32, 38, 14, 0, Math.PI * 2);
      ctx.arc(32, 38, 14, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Lobo-guará': {
      // Lobo-guará brasileiro ruivo com patas escuras e orelhões
      ctx.fillStyle = '#ea580c';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      // Orelhas grandes
      ctx.beginPath();
      ctx.moveTo(-26, -18);
      ctx.lineTo(-34, -60);
      ctx.lineTo(-6, -34);
      ctx.closePath();
      ctx.moveTo(26, -18);
      ctx.lineTo(34, -60);
      ctx.lineTo(6, -34);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Rosto afilado
      ctx.beginPath();
      ctx.arc(0, 0, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Crina escura no topo e focinho branco
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, 18, 22, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-14, -8, 4.5, 0, Math.PI * 2);
      ctx.arc(14, -8, 4.5, 0, Math.PI * 2);
      ctx.arc(0, 14, 7, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Lua': {
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, 48, 0.5, Math.PI * 2 - 0.5);
      ctx.quadraticCurveTo(-8, 0, 42, -22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      return true;
    }

    case 'Mico-leão': {
      // Mico-leão-dourado brasileiro!
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      for (let i = 0; i < 12; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / 12);
        ctx.beginPath();
        ctx.ellipse(0, -40, 14, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#fb923c';
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-10, -4, 4.5, 0, Math.PI * 2);
      ctx.arc(10, -4, 4.5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Morango': {
      ctx.fillStyle = '#22c55e';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-18, -42, 16, 8, -0.3, 0, Math.PI * 2);
      ctx.ellipse(18, -42, 16, 8, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(0, 52);
      ctx.quadraticCurveTo(-48, 12, -36, -34);
      ctx.quadraticCurveTo(0, -44, 36, -34);
      ctx.quadraticCurveTo(48, 12, 0, 52);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      [
        [-16, -14],
        [16, -14],
        [0, 4],
        [-14, 20],
        [14, 20],
      ].forEach(([x, y]) => {
        ctx.beginPath();
        ctx.ellipse(x, y, 2.5, 4.2, 0, 0, Math.PI * 2);
        ctx.fill();
      });
      return true;
    }

    case 'Nambu': {
      ctx.fillStyle = '#854d0e';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-4, 14, 42, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(28, -16, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(44, -18);
      ctx.lineTo(62, -12);
      ctx.lineTo(44, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(32, -20, 4, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Narval': {
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-10, 10, 46, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(32, -4);
      ctx.lineTo(74, -22);
      ctx.lineTo(34, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(16, 2, 4.5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Onça': {
      // Onça-pintada brasileira com rosetas!
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-30, -34, 14, 0, Math.PI * 2);
      ctx.arc(30, -34, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 2, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Rosetas da onça
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 4;
      [
        [-22, -18],
        [22, -18],
        [-24, 18],
        [24, 18],
      ].forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 1.6);
        ctx.stroke();
      });
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.ellipse(0, 18, 18, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-14, -4, 5, 0, Math.PI * 2);
      ctx.arc(14, -4, 5, 0, Math.PI * 2);
      ctx.arc(0, 12, 6, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Ovo': {
      ctx.fillStyle = '#fffbeb';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(0, 4, 38, 50, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(-12, -12, 10, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Papagaio': {
      ctx.fillStyle = '#22c55e';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-6, 12, 36, 44, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(12, -24, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(12, -32, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(32, -26);
      ctx.quadraticCurveTo(54, -22, 46, -6);
      ctx.lineTo(30, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(20, -24, 4.5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Pipoca': {
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4;
      [
        [-22, -24],
        [0, -34],
        [22, -22],
        [-10, -14],
        [12, -12],
      ].forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(-36, -6);
      ctx.lineTo(36, -6);
      ctx.lineTo(26, 54);
      ctx.lineTo(-26, 54);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-12, -4, 24, 56);
      return true;
    }

    case 'Quati': {
      // Quati brasileiro com rabo listrado e focinho comprido!
      ctx.fillStyle = '#92400e';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      // Rabo listrado erguido
      ctx.beginPath();
      ctx.roundRect(-58, -48, 22, 68, 11);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(-56, -34, 18, 10);
      ctx.fillRect(-56, -12, 18, 10);
      // Corpo e focinho longo do quati
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.ellipse(-6, 18, 40, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(16, -12);
      ctx.lineTo(62, 4);
      ctx.lineTo(22, 20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(30, 0, 4, 0, Math.PI * 2);
      ctx.arc(60, 4, 5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Quero-quero': {
      ctx.fillStyle = '#94a3b8';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-4, 14, 38, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(24, -14, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Peninha na nuca
      ctx.beginPath();
      ctx.moveTo(16, -32);
      ctx.lineTo(0, -48);
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(42, -16);
      ctx.lineTo(58, -10);
      ctx.lineTo(42, -6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(28, -18, 4, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Raposa': {
      ctx.fillStyle = '#f97316';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-36, -12);
      ctx.lineTo(-34, -54);
      ctx.lineTo(-10, -28);
      ctx.closePath();
      ctx.moveTo(36, -12);
      ctx.lineTo(34, -54);
      ctx.lineTo(10, -28);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 44);
      ctx.lineTo(-44, -6);
      ctx.quadraticCurveTo(0, -34, 44, -6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-16, 16, 16, 0, Math.PI * 2);
      ctx.arc(16, 16, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-14, -4, 4.5, 0, Math.PI * 2);
      ctx.arc(14, -4, 4.5, 0, Math.PI * 2);
      ctx.arc(0, 38, 6, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Robô': {
      ctx.fillStyle = '#94a3b8';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(0, -54);
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(0, -56, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(-42, -32, 84, 72, 16);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(-16, -4, 9, 0, Math.PI * 2);
      ctx.arc(16, -4, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-20, 18, 40, 10);
      return true;
    }

    case 'Sagui': {
      // Sagui brasileiro com tufos brancos nas orelhas!
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-40, -14, 18, 0, Math.PI * 2);
      ctx.arc(40, -14, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#78716c';
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e7e5e4';
      ctx.beginPath();
      ctx.ellipse(0, 14, 20, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-12, -6, 4.5, 0, Math.PI * 2);
      ctx.arc(12, -6, 4.5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Sapo': {
      ctx.fillStyle = '#22c55e';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-22, -30, 16, 0, Math.PI * 2);
      ctx.arc(22, -30, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 8, 46, 36, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-22, -30, 9, 0, Math.PI * 2);
      ctx.arc(22, -30, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-22, -30, 4.5, 0, Math.PI * 2);
      ctx.arc(22, -30, 4.5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Tucano': {
      // Tucano brasileiro com bico laranja enorme e papo amarelo!
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-18, 12, 34, 44, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.ellipse(-6, 4, 20, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      // Bico laranja icônico
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(4, -36);
      ctx.quadraticCurveTo(64, -36, 62, -6);
      ctx.lineTo(6, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(54, -14, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(-4, -20, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-4, -20, 3.5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Trem': {
      ctx.fillStyle = '#3b82f6';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(-52, -18, 104, 52, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-46, -46, 36, 32);
      ctx.strokeRect(-46, -46, 36, 32);
      ctx.fillRect(16, -42, 18, 24);
      ctx.strokeRect(16, -42, 18, 24);
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-30, 38, 14, 0, Math.PI * 2);
      ctx.arc(6, 38, 14, 0, Math.PI * 2);
      ctx.arc(36, 38, 14, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Uirapuru': {
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-6, 10, 36, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.arc(24, -14, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(42, -16);
      ctx.lineTo(56, -10);
      ctx.lineTo(42, -6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(28, -18, 4, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Urso': {
      ctx.fillStyle = '#92400e';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-32, -32, 16, 0, Math.PI * 2);
      ctx.arc(32, -32, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 2, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.ellipse(0, 14, 20, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-15, -6, 4.5, 0, Math.PI * 2);
      ctx.arc(15, -6, 4.5, 0, Math.PI * 2);
      ctx.arc(0, 10, 6, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Vaga-lume': {
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(-20, 14, 28 + Math.sin(t * 10) * 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-6, 8, 34, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.ellipse(-22, 12, 16, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.ellipse(-2, -20, 22, 14, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      return true;
    }

    case 'Violão': {
      ctx.save();
      ctx.rotate(0.25);
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 24, 30, 0, Math.PI * 2);
      ctx.arc(0, -6, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-6, -64, 12, 52);
      ctx.beginPath();
      ctx.arc(0, 6, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return true;
    }

    case 'Wombat':
    case 'Wallaby': {
      ctx.fillStyle = word === 'Wombat' ? '#a8a29e' : '#d97706';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-26, -30, 14, 0, Math.PI * 2);
      ctx.arc(26, -30, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 4, 44, 38, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-14, -6, 4.5, 0, Math.PI * 2);
      ctx.arc(14, -6, 4.5, 0, Math.PI * 2);
      ctx.arc(0, 10, 7, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Xexéu': {
      // Xexéu brasileiro preto e amarelo vivo
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-8, 12, 36, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.ellipse(-18, 10, 18, 12, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(24, -14, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(38, -18);
      ctx.lineTo(58, -12);
      ctx.lineTo(38, -6);
      ctx.closePath();
      ctx.fill();
      return true;
    }

    case 'Xaréu': {
      ctx.save();
      ctx.translate(0, bob);
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(4, 0, 44, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-38, 0);
      ctx.lineTo(-60, -22);
      ctx.lineTo(-60, 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(26, -6, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return true;
    }

    case 'Yak': {
      ctx.fillStyle = '#57534e';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(-28, -28, 20, Math.PI * 0.4, Math.PI * 1.4);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(28, -28, 20, -Math.PI * 0.4, Math.PI * 0.6);
      ctx.stroke();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 6, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-14, 0, 4.5, 0, Math.PI * 2);
      ctx.arc(14, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Yoyo': {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -64);
      ctx.lineTo(0, -18);
      ctx.stroke();
      ctx.fillStyle = '#ec4899';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 14, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(0, 14, 16, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    case 'Zangão': {
      ctx.fillStyle = '#e0f2fe';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(-18, -30, 20, 28, -0.3, 0, Math.PI * 2);
      ctx.ellipse(18, -30, 20, 28, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(0, 8, 48, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.fillRect(-14, -24, 10, 64);
      ctx.fillRect(6, -24, 10, 64);
      return true;
    }

    case 'Zíper': {
      ctx.fillStyle = '#cbd5e1';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5;
      ctx.fillRect(-20, -56, 40, 112);
      ctx.strokeRect(-20, -56, 40, 112);
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.roundRect(-14, -18, 28, 38, 8);
      ctx.fill();
      ctx.stroke();
      return true;
    }

    default:
      return false;
  }
}
