// Clip final. t: segundos desde que empezó.
AR.cita = {
  DURACION: 4,
  dibujar(ctx, t) {
    const r = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
    ['#3b2a6b', '#8a3f86', '#e0607a', '#ffae62'].forEach((c, i) => r(c, 0, i * 34, 320, 34));
    ctx.fillStyle = '#ffe58a'; ctx.beginPath(); ctx.arc(160, 132, 30, 0, 7); ctx.fill();
    r('#2a5f9e', 0, 132, 320, 40); r('#d9b77c', 0, 172, 320, 52);
    for (let i = 0; i < 12; i++) r('#ffd9a0', 142 + (i * 13) % 34, 136 + i * 3, 12, 1);
    ctx.save(); ctx.translate(-104, -8); AR.vehiculo.dibujar(ctx, 0, true); ctx.restore();
    const persona = (x, pelo, ropa, paso) => {
      r(pelo, x - 7, 136, 14, 8); r('#f1bd93', x - 5, 142, 10, 10);
      r(ropa, x - 7, 152, 14, 24);
      r('#222', x - 6 - paso, 176, 4, 14); r('#222', x + 2 + paso, 176, 4, 14);
    };
    const x = 112 + Math.min(1, t / 2.2) * 88;
    persona(x, '#7a4a22', '#2b4c9b', t < 2.2 ? Math.floor(t * 6) % 2 * 3 : 0);
    persona(224, '#ffd23f', '#e8202c', 0);
    if (t > 2.2) {
      [0, 1, 2].forEach(i => {
        const h = 126 - ((t - 2.2) * 35 + i * 22) % 66, hx = 202 + i * 9;
        r('#ff4f6d', hx, h, 4, 4); r('#ff4f6d', hx + 6, h, 4, 4);
        r('#ff4f6d', hx, h + 3, 10, 3); r('#ff4f6d', hx + 3, h + 6, 4, 3);
      });
    }
    if (t > 3) AR.menus.texto(ctx, 'FIN', 24, 6, '#fff');
  }
};
