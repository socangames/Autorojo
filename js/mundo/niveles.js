AR.progreso = {
  indice: 0, meta: 0,
  cargar(i) {
    const n = AR.niveles[i];
    this.indice = i;
    // El trazado se encadena tres veces; la meta queda antes del final.
    AR.carretera.cargar({ tramos: [...n.tramos, ...n.tramos, ...n.tramos], decorado: n.decorado });
    this.meta = AR.carretera.largoTotal() - 6000;
    // Segundos disponibles: el margen se achica en cada nivel.
    this.limite = Math.ceil(this.meta / AR.config.AUTO.MAXIMA * (1.5 - i * 0.03));
  },
  actual() { return AR.niveles[this.indice]; },
  haySiguiente() { return this.indice + 1 < AR.niveles.length; },
  llego() { return AR.vehiculo.z >= this.meta; }
};
