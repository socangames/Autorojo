AR.vehiculo = {
  x: 0, z: 0, velocidad: 0,   // x: -1 a 1 es asfalto
  reiniciar() { this.x = 0; this.z = 0; this.velocidad = 0; this.golpe = 0; },
  dibujar(ctx, giro, vacio) {
    const temblor = this.golpe > 0 ? (Math.floor(this.golpe * 30) % 2 ? 3 : -3) : 0;
    const x = 160 + giro * 3 + temblor, r = (c, a, b, w, h) => { ctx.fillStyle = c; ctx.fillRect(x + a, b, w, h); };
    r('#111', -34, 204, 14, 14); r('#111', 20, 204, 14, 14);
    if (!vacio) r('#7a4a22', -14 + giro, 180, 10, 10);
    r('#9b1020', -26 + giro, 188, 52, 7);
    r('#e8202c', -34, 194, 68, 18);
    r('#222', -28, 198, 56, 8);
    r('#ff9a2e', -30, 199, 9, 6); r('#ff9a2e', 21, 199, 9, 6);
    r('#eee', -8, 207, 16, 5);
  }
};
AR.vehiculo.golpe = 0;
AR.eventos.escuchar('choque', c => {
  const v = AR.vehiculo;
  v.velocidad = c.velocidad; v.golpe = 0.6;
  if (c.x !== undefined) v.x = c.x;
});
