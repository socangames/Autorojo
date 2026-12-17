AR.estado = { pantalla: 'titulo', tiempo: 0, tiempoJuego: 0, depurar: false, fps: 0 };

AR.motor = (function () {
  const TRANSICIONES = { titulo: ['historia'], historia: ['jugando'], jugando: ['pausa', 'completado', 'perdido', 'final'], perdido: ['jugando'], final: ['cita'], cita: ['titulo'], completado: ['jugando', 'titulo'], pausa: ['jugando', 'titulo'] };
  let anterior = null, acumulado = 0, cuadros = 0, reloj = 0;

  function cambiar(destino) {
    const origen = AR.estado.pantalla;
    if (!TRANSICIONES[origen].includes(destino)) return false;
    AR.estado.pantalla = destino;
    AR.estado.desde = AR.estado.tiempo;
    if (destino === 'pausa') AR.estado.opcion = 0;
    AR.eventos.emitir('pantalla', { origen, destino });
    return true;
  }
  function reiniciar() {
    AR.vehiculo.reiniciar(); AR.trafico.cargar(); AR.estado.tiempoJuego = 0;
  }
  // Opciones de pausa: 0 continuar, 1 reiniciar, 2 menú.
  function elegir(opcion) {
    if (opcion === 1) reiniciar();
    cambiar(opcion === 2 ? 'titulo' : 'jugando');
  }
  function actualizar(dt) {
    const e = AR.estado, i = AR.input;
    e.tiempo += dt;
    if (i.recienPresionada('depurar')) e.depurar = !e.depurar;
    if (e.pantalla === 'jugando') {
      if (i.recienPresionada('pausa')) cambiar('pausa');
      else { e.tiempoJuego += dt; AR.fisica.actualizar(e, dt); AR.trafico.actualizar(dt); AR.colisiones.actualizar(dt); if (AR.progreso.llego()) cambiar(AR.progreso.haySiguiente() ? 'completado' : 'final');
      else if (e.tiempoJuego >= AR.progreso.limite) cambiar('perdido'); }
    } else if (e.pantalla === 'pausa') {
      const paso = (i.recienPresionada('derecha') ? 1 : 0) - (i.recienPresionada('izquierda') ? 1 : 0);
      e.opcion = (e.opcion + paso + 3) % 3;
      if (i.recienPresionada('pausa')) cambiar('jugando');
      else if (i.recienPresionada('confirmar')) elegir(e.opcion);
    } else if (e.pantalla === 'cita') {
      if (e.tiempo - e.desde >= AR.cita.DURACION) cambiar('titulo');
    } else if (i.recienPresionada('confirmar')) {
      if (e.pantalla === 'titulo') cambiar('historia');
      else if (e.pantalla === 'final') cambiar('cita');
      else {
        AR.progreso.cargar(e.pantalla === 'completado' ? AR.progreso.indice + 1 : e.pantalla === 'perdido' ? AR.progreso.indice : 0);
        reiniciar(); cambiar('jugando');
      }
    }
    i.finPaso();
  }
  // Paso fijo: el juego avanza igual en pantallas de 60 o 120 Hz.
  function avanzar(delta) {
    const { PASO, MAX_DELTA } = AR.config;
    acumulado += Math.min(delta, MAX_DELTA);
    while (acumulado >= PASO) { actualizar(PASO); acumulado -= PASO; }
  }
  function cuadro(ahora) {
    const delta = anterior === null ? 0 : (ahora - anterior) / 1000;
    anterior = ahora;
    avanzar(delta);
    cuadros++; reloj += delta;
    if (reloj >= 1) { AR.estado.fps = Math.round(cuadros / reloj); cuadros = 0; reloj = 0; }
    AR.renderer.dibujar(AR.estado);
    if (AR.audio) AR.audio.actualizar(AR.estado);
    requestAnimationFrame(cuadro);
  }
  return { cambiar, actualizar, avanzar, iniciar() { requestAnimationFrame(cuadro); } };
})();
