AR.trafico = {
  autos: [],
  cargar() {
    const total = AR.carretera.largoTotal(), colores = ['#2f6fe0','#f2c12e','#2fae66','#e8e8e8','#8a4fd0'];
    this.autos = Array.from({ length: Math.round(total / 10000) }, (_, i) => ({
      x: [-0.65, 0, 0.65][(i * 2) % 3], z: (3000 + i * 10000) % total,
      velocidad: 3000 + (i % 4) * 900, color: colores[i % 5]
    }));
  },
  actualizar(dt) {
    const total = AR.carretera.largoTotal();
    this.autos.forEach(a => { a.z = (a.z + a.velocidad * dt) % total; });
  }
};
