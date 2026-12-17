// Botones táctiles: activos mientras se mantienen presionados.
document.querySelectorAll('[data-accion]').forEach(boton => {
  const accion = boton.dataset.accion;
  const soltar = e => { AR.input.soltar(accion, 'b' + e.pointerId); boton.classList.remove('activo'); };
  boton.addEventListener('pointerdown', e => {
    e.preventDefault(); boton.setPointerCapture(e.pointerId);
    AR.input.presionar(accion, 'b' + e.pointerId); boton.classList.add('activo');
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => boton.addEventListener(t, soltar));
  boton.addEventListener('contextmenu', e => e.preventDefault());
});
