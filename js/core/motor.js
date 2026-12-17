AR.estado = { pantalla: 'titulo', opcion: 0, tiempo: 0, tiempoJuego: 0, depurar: false, fps: 0 };

AR.motor = (function () {
  const TRANSICIONES = { titulo: ['historia', 'opciones'], opciones: ['titulo'], historia: ['jugando'], jugando: ['pausa', 'completado', 'perdido', 'final'], perdido: ['jugando'], final: ['cita'], cita: ['titulo'], completado: ['jugando', 'titulo'], pausa: ['jugando', 'titulo'] };
  let anterior = null, acumulado = 0, cuadros = 0, reloj = 0;

  function cambiar(destino) {
    const origen = AR.estado.pantalla;
    if (!TRANSICIONES[origen].includes(destino)) return false;
    AR.estado.pantalla = destino;
    AR.estado.desde = AR.estado.tiempo;
    if (destino === 'pausa' || destino === 'titulo' || destino === 'opciones') AR.estado.opcion = 0;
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
  // Opciones: fila 0 música, fila 1 efectos; valor true (si), false (no) o sin valor para alternar.
  function ajustar(fila, valor) {
    const k = fila === 0 ? 'musica' : 'efectos';
    AR.ajustes[k] = valor === undefined ? !AR.ajustes[k] : valor;
    if (AR.audio) AR.audio.aplicar(k);
  }
  function menuTitulo(e, i) {
    const t = i.toque(), fila = t ? AR.menus.fila('titulo', t.y) : null;
    if (t && fila < 0) return;
    if (t) e.opcion = fila;
    else e.opcion = (e.opcion + (i.recienPresionada('frenar') ? 1 : 0) - (i.recienPresionada('acelerar') ? 1 : 0) + 2) % 2;
    if (i.recienPresionada('confirmar')) cambiar(e.opcion === 0 ? 'historia' : 'opciones');
  }
  function menuOpciones(e, i) {
    const t = i.toque(), fila = t ? AR.menus.fila('opciones', t.y) : null;
    if (i.recienPresionada('pausa')) return cambiar('titulo');
    if (t && fila < 0) return;
    if (t) e.opcion = fila;
    else e.opcion = (e.opcion + (i.recienPresionada('frenar') ? 1 : 0) - (i.recienPresionada('acelerar') ? 1 : 0) + 3) % 3;
    if (e.opcion < 2) {
      if (i.recienPresionada('izquierda')) ajustar(e.opcion, true);
      else if (i.recienPresionada('derecha')) ajustar(e.opcion, false);
      else if (i.recienPresionada('confirmar')) ajustar(e.opcion, t && t.x >= 165 ? t.x < 228 : undefined);
    } else if (i.recienPresionada('confirmar')) cambiar('titulo');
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
      const paso = (i.recienPresionada('frenar') ? 1 : 0) - (i.recienPresionada('acelerar') ? 1 : 0);
      e.opcion = (e.opcion + paso + 3) % 3;
      if (i.recienPresionada('pausa')) cambiar('jugando');
      else if (i.recienPresionada('confirmar')) elegir(e.opcion);
    } else if (e.pantalla === 'titulo') {
      menuTitulo(e, i);
    } else if (e.pantalla === 'opciones') {
      menuOpciones(e, i);
    } else if (e.pantalla === 'cita') {
      if (e.tiempo - e.desde >= AR.cita.DURACION) cambiar('titulo');
    } else if (i.recienPresionada('confirmar')) {
      if (e.pantalla === 'final') cambiar('cita');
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
