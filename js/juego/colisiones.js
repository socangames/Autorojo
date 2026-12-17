AR.colisiones = {
  DISTANCIA: 900,  // a esta profundidad se dibuja nuestro auto
  actualizar(dt) {
    const v = AR.vehiculo, R = AR.carretera, total = R.largoTotal();
    v.golpe = Math.max(0, v.golpe - dt);
    AR.trafico.autos.forEach(auto => {
      const d = (auto.z - v.z + total) % total;
      if (d > 600 && d < 950 && v.velocidad > auto.velocidad && Math.abs(auto.x - v.x) < 0.32) {
        auto.z = (v.z + 1100) % total;
        AR.eventos.emitir('choque', { velocidad: auto.velocidad * 0.5 });
      }
    });
    if (v.velocidad === 0) return;
    const n = Math.floor(((v.z + this.DISTANCIA) % total) / R.LARGO), lado = Math.sign(v.x);
    const tipo = lado && R.decorado(n, lado);
    const medio = { edificio: 0.45, arbol: 0.05, farol: 0.025, molino: 0.04, cactus: 0.06, roca: 0.2, palmera: 0.04 }[tipo];
    if (tipo && Math.abs(Math.abs(v.x) - 1.8) < 0.16 + medio)
      AR.eventos.emitir('choque', { velocidad: 0, x: lado * 1.1 });
  }
};
