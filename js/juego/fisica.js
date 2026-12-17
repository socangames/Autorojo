AR.fisica = {
  actualizar(estado, dt) {
    const v = AR.vehiculo, i = AR.input, c = AR.config.AUTO;
    const relativa = v.velocidad / c.MAXIMA;
    const giro = (i.activa('derecha') ? 1 : 0) - (i.activa('izquierda') ? 1 : 0);
    const curva = AR.carretera.segmento(v.z).curva;
    v.x += dt * relativa * (giro * c.GIRO - curva * relativa * c.CENTRIFUGA);
    let a = -c.ROCE;
    if (i.activa('frenar')) a = -c.FRENO;
    else if (i.activa('acelerar')) a = c.ACELERACION * (1 - relativa * 0.6);
    if (Math.abs(v.x) > 1 && v.velocidad > c.MAXIMA / 4) a = -c.FRENO * 0.7;
    v.velocidad = Math.max(0, Math.min(c.MAXIMA, v.velocidad + a * dt));
    v.x = Math.max(-2, Math.min(2, v.x));
    v.z = (v.z + v.velocidad * dt) % AR.carretera.largoTotal();
  }
};
