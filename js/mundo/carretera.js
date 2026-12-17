AR.carretera = (function () {
  const LARGO = 200;
  let segmentos = [], objetos = [];
  function cargar(nivel) {
    segmentos = []; let y = 0;
    objetos = nivel.decorado || ['edificio', 'arbol', 'farol'];
    nivel.tramos.forEach(([n, curva, pendiente]) => {
      const y0 = y;
      for (let i = 0; i < n; i++) {
        // Entradas y salidas suaves, sin escalones.
        const curvaSuave = curva * Math.sin(Math.PI * (i + 0.5) / n);
        const y1 = y;
        y = y0 + pendiente * n * (1 - Math.cos(Math.PI * (i + 1) / n)) / 2;
        segmentos.push({ curva: curvaSuave, y1, y2: y });
      }
    });
  }
  return {
    LARGO, cargar,
    decorado(n, lado) {
      return n % 7 === 0 ? objetos[(n / 7 + (lado > 0 ? 1 : 0)) % 3] : null;
    },
    largoTotal: () => segmentos.length * LARGO,
    segmento: z => segmentos[Math.floor(z / LARGO) % segmentos.length]
  };
})();
