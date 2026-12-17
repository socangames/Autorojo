AR.hud = {
  dibujar(ctx, estado) {
    const t = AR.menus.texto;
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(0, 0, 320, 18);
    t(ctx, AR.progreso.actual().nombre, 4, 2, '#fff');
    ctx.save(); ctx.translate(-120, 0);
    t(ctx, Math.round(AR.vehiculo.velocidad / AR.config.AUTO.MAXIMA * 260) + ' KMH', 4, 2, '#ffd23f');
    ctx.translate(240, 0);
    const resta = Math.max(0, Math.ceil(AR.progreso.limite - estado.tiempoJuego));
    t(ctx, 'TIEMPO ' + resta, 4, 2, resta <= 10 ? '#ff4040' : '#fff');
    ctx.restore();
    const avance = Math.min(1, AR.vehiculo.z / AR.progreso.meta);
    ctx.fillStyle = '#000'; ctx.fillRect(60, 20, 200, 4);
    ctx.fillStyle = '#ff2e2e'; ctx.fillRect(60, 20, Math.round(200 * avance), 4);
    ctx.fillStyle = '#fff'; ctx.fillRect(261, 16, 2, 9); ctx.fillRect(263, 16, 7, 5);
  }
};
