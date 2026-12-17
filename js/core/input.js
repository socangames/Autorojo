// Cada acción recuerda quién la mantiene (tecla o, más adelante, botón táctil).
AR.input = (function () {
  const fuentes = {};
  let nuevas = new Set(), toque = null;
  const activa = a => !!fuentes[a] && fuentes[a].size > 0;
  function presionar(accion, fuente) {
    if (!activa(accion)) nuevas.add(accion);
    (fuentes[accion] = fuentes[accion] || new Set()).add(fuente);
  }
  function soltar(accion, fuente) { if (fuentes[accion]) fuentes[accion].delete(fuente); }
  function soltarTodo() { Object.values(fuentes).forEach(s => s.clear()); nuevas.clear(); }
  function iniciar(ventana, canvas) {
    ventana.addEventListener('keydown', e => {
      const a = AR.config.TECLAS[e.code];
      if (!a) return;
      e.preventDefault();
      if (!e.repeat) presionar(a, e.code);
    });
    ventana.addEventListener('keyup', e => {
      const a = AR.config.TECLAS[e.code];
      if (a) soltar(a, e.code);
    });
    ventana.addEventListener('blur', soltarTodo);
    canvas.addEventListener('pointerdown', e => {
      const r = canvas.getBoundingClientRect();
      toque = { x: (e.clientX - r.left) / r.width * AR.config.ANCHO, y: (e.clientY - r.top) / r.height * AR.config.ALTO };
      presionar('confirmar', 'p' + e.pointerId);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t =>
      canvas.addEventListener(t, e => soltar('confirmar', 'p' + e.pointerId)));
  }
  return {
    iniciar, presionar, soltar, soltarTodo, activa,
    recienPresionada: a => nuevas.has(a),
    toque: () => toque,
    finPaso() { nuevas = new Set(); toque = null; }
  };
})();
