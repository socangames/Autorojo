(function () {
  const canvas = document.getElementById('juego');
  AR.renderer.iniciar(canvas);
  AR.input.iniciar(window, canvas);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    AR.input.soltarTodo();
    AR.motor.cambiar('pausa');
  });
  AR.progreso.cargar(0);
  AR.trafico.cargar();
  AR.motor.iniciar();
})();
