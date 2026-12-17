AR.renderer = (function () {
  let canvas, ctx;
  // Escala entera en píxeles físicos: nítido y sin deformar.
  function calcularEscala(ancho, alto, dpr) {
    const { ANCHO, ALTO } = AR.config;
    const exacta = Math.min(ancho * dpr / ANCHO, alto * dpr / ALTO);
    const k = exacta >= 1 ? Math.floor(exacta) : exacta;
    return { ancho: ANCHO * k / dpr, alto: ALTO * k / dpr };
  }
  function ajustar() {
    const caja = canvas.parentElement;
    const t = calcularEscala(caja.clientWidth, caja.clientHeight, window.devicePixelRatio || 1);
    canvas.style.width = t.ancho + 'px';
    canvas.style.height = t.alto + 'px';
  }
  function poligono(c, color, p) {
    c.fillStyle = color; c.beginPath(); c.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.fill();
  }
  function escena(c) {
    const n = AR.progreso.actual(), v = AR.vehiculo, R = AR.carretera, L = R.LARGO;
    n.cielo.forEach((col, i) => { c.fillStyle = col; c.fillRect(0, i * 36, 320, i === 3 ? 116 : 36); });
    if (n.fondo === 'campo') {
      poligono(c, '#6f8f5a', [0,112,60,88,130,112,210,80,320,112]);
    } else if (n.fondo === 'costa') {
      c.fillStyle = '#1f7fb8'; c.fillRect(0, 92, 320, 20);
      c.fillStyle = '#bfe8ff'; for (let i = 0; i < 16; i++) c.fillRect((i * 67) % 320, 95 + (i * 7) % 15, 8, 1);
    } else if (n.fondo === 'calor') {
      c.fillStyle = '#fff2a8'; c.beginPath(); c.arc(160, 80, 26, 0, 7); c.fill();
      poligono(c, '#8a3f34', [0,112,30,90,80,90,100,112,230,112,250,96,290,96,320,112]);
    } else {
    c.fillStyle = '#3b3a63';
    [30,52,24,44,60,36,28,48,34,56,26].forEach((h, i) => c.fillRect(i * 30, 120 - h, 27, h));
    c.fillStyle = '#f2ead8'; c.fillRect(228, 46, 8, 74); poligono(c, '#f2ead8', [228,46,232,36,236,46]);
    }
    c.fillStyle = n.pasto[0]; c.fillRect(0, 112, 320, 112);
    const base = Math.floor(v.z / L), parte = (v.z % L) / L, s0 = R.segmento(v.z);
    const camY = 1000 + s0.y1 + (s0.y2 - s0.y1) * parte, fondo = 0.84;
    let x = 0, dx = -s0.curva * parte, maxY = 224;
    const vistos = [];
    function proyectar(y, z, desvio) {
      const e = fondo / z;
      return { x: 160 + e * (-v.x * 1400 - desvio) * 160, y: Math.round(112 - e * (y - camY) * 112), w: e * 1400 * 160 };
    }
    for (let i = 0; i < 120; i++) {
      const s = R.segmento((base + i) * L), z = (i - parte) * L;
      const x1 = x; x += dx; dx += s.curva;
      if (z <= fondo * 200) continue;
      const a = proyectar(s.y1, z, x1), b = proyectar(s.y2, z + L, x);
      vistos.push({ i: base + i, a, b, corte: maxY });
      if (b.y >= maxY || b.y >= a.y) continue;
      const t = Math.floor((base + i) / 3) % 2;
      const franja = (color, k1, k2, d) => poligono(c, color,
        [a.x + a.w * k1, a.y, a.x + a.w * k2, a.y, b.x + b.w * (k2), b.y, b.x + b.w * (k1), b.y]);
      c.fillStyle = n.pasto[t]; c.fillRect(0, b.y, 320, Math.min(a.y, maxY) - b.y);
      franja(n.borde[t], -1.15, 1.15);
      franja(n.asfalto[t], -1, 1);
      if (!t) { franja('#fff', -0.35, -0.32); franja('#fff', 0.32, 0.35); }
      maxY = b.y;
    }
    objetos(c, vistos);
  }
  // De lejos a cerca; las lomas ocultan lo que queda detrás.
  function objetos(c, vistos) {
    const S = AR.sprites, L = AR.carretera.LARGO, total = AR.carretera.largoTotal() / L;
    for (let k = vistos.length - 1; k >= 0; k--) {
      const { i, a, b, corte } = vistos[k], n = i % total;
      if (a.w < 4) continue;
      c.save(); c.beginPath(); c.rect(0, 0, 320, corte); c.clip();
      if (n % 7 === 0) [-1, 1].forEach(lado => {
        const tipo = AR.carretera.decorado(n, lado);
        S[tipo](c, a.x + lado * a.w * 1.8, a.y, a.w, n / 7);
      });
      if (n === Math.floor(AR.progreso.meta / L)) S.meta(c, a.x, a.y, a.w);
      AR.trafico.autos.forEach(t => {
        if (Math.floor(t.z / L) !== n) return;
        const p = (t.z % L) / L, m = a.w + (b.w - a.w) * p;
        S.auto(c, a.x + (b.x - a.x) * p + t.x * m, a.y + (b.y - a.y) * p, m, t.color);
      });
      c.restore();
    }
  }
  return {
    calcularEscala,
    iniciar(c) {
      canvas = c; ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = false;
      window.addEventListener('resize', ajustar);
      ajustar();
    },
    dibujar(estado) {
      if (['jugando', 'pausa', 'completado', 'perdido', 'final'].includes(estado.pantalla)) {
        escena(ctx);
        AR.vehiculo.dibujar(ctx, (AR.input.activa('derecha') ? 1 : 0) - (AR.input.activa('izquierda') ? 1 : 0));
        AR.efectos.dibujar(ctx, estado);
        AR.hud.dibujar(ctx, estado);
      }
      if (estado.pantalla === 'cita') AR.cita.dibujar(ctx, estado.tiempo - estado.desde);
      AR.menus.dibujar(ctx, estado);
    }
  };
})();
