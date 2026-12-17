AR.efectos = {
  dibujar(ctx, estado) {
    const tipo = AR.progreso.actual().efecto;
    const p = Math.min(1, AR.vehiculo.z / AR.progreso.meta);
    if (tipo === 'tormenta') {
      ctx.fillStyle = 'rgba(70,80,110,.45)'; ctx.fillRect(0, 96, 320, 48);
      ctx.fillStyle = 'rgba(190,210,255,.55)';
      for (let i = 0; i < 70; i++) {
        const x = (i * 97 + estado.tiempo * 60) % 320, y = (i * 53 + estado.tiempo * 420) % 224;
        ctx.fillRect(Math.floor(x), Math.floor(y), 1, 7);
      }
    } else if (tipo === 'amanecer') {
      ctx.fillStyle = 'rgba(5,8,40,' + 0.65 * (1 - p) + ')'; ctx.fillRect(0, 0, 320, 224);
      ctx.fillStyle = 'rgba(255,255,255,' + (1 - p) + ')';
      for (let i = 0; i < 40; i++) ctx.fillRect((i * 83) % 320, 24 + (i * 29) % 70, 1, 1);
    }
  }
};
