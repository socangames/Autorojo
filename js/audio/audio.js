// Sonidos sintetizados con Web Audio: no necesita archivos.
AR.audio = (function () {
  const VOL_EFECTOS = 0.18, VOL_MUSICA = 0.2;   // volumen de cada canal
  let ac, salida, gEfectos, gMusica, analizador, motor, gMotor, gLluvia, ruido, mudo = false;
  let clave = null, paso = 0, proxima = 0;
  try {
    const g = JSON.parse(localStorage.getItem('autorojo.ajustes'));
    if (g) { AR.ajustes.musica = g.musica !== false; AR.ajustes.efectos = g.efectos !== false; }
  } catch (e) { /* sin almacenamiento: quedan los valores por defecto */ }
  function crear() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (ac) { if (ac.state !== 'running') ac.resume(); return; }
    ac = new AC();
    salida = ac.createGain(); salida.gain.value = mudo ? 0 : 1; salida.connect(ac.destination);
    gEfectos = ac.createGain(); gEfectos.connect(salida);
    gMusica = ac.createGain(); gMusica.connect(salida);
    analizador = ac.createAnalyser(); salida.connect(analizador);
    motor = ac.createOscillator(); motor.type = 'sawtooth';
    const filtro = ac.createBiquadFilter(); filtro.frequency.value = 500;
    gMotor = ac.createGain(); gMotor.gain.value = 0;
    motor.connect(filtro).connect(gMotor).connect(gEfectos); motor.start();
    ruido = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = ruido.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const lluvia = ac.createBufferSource(); lluvia.buffer = ruido; lluvia.loop = true;
    gLluvia = ac.createGain(); gLluvia.gain.value = 0;
    lluvia.connect(gLluvia).connect(gEfectos); lluvia.start();
    aplicar();
    ac.resume();
  }
  function nota(frec, inicio, dur, tipo) {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + inicio;
    o.type = tipo || 'square'; o.frequency.value = frec;
    g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(gEfectos); o.start(t); o.stop(t + dur);
  }
  function choque() {
    if (!ac) return;
    const s = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime;
    s.buffer = ruido; g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    s.connect(g).connect(gEfectos); s.start(t); s.stop(t + 0.35);
  }
  function aplicar(cambio) {
    if (gEfectos) gEfectos.gain.value = AR.ajustes.efectos ? VOL_EFECTOS : 0;
    if (gMusica) gMusica.gain.value = AR.ajustes.musica ? VOL_MUSICA : 0;
    try { localStorage.setItem('autorojo.ajustes', JSON.stringify(AR.ajustes)); } catch (e) { /* sin almacenamiento */ }
    if (cambio === 'efectos' && AR.ajustes.efectos && ac) nota(880, 0, 0.12);
  }
  // Música: se programa unos instantes por adelantado, paso a paso (semicorcheas).
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const semitonos = (modo, d) => modo[d % modo.length] + 12 * Math.floor(d / modo.length);
  function tono(onda, frec, t, dur, vol) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = onda; o.frequency.value = frec;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(gMusica); o.start(t); o.stop(t + dur + 0.02);
  }
  function bombo(t) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    g.gain.setValueAtTime(0.4, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
    o.connect(g).connect(gMusica); o.start(t); o.stop(t + 0.17);
  }
  function hat(t) {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = ruido; f.type = 'highpass'; f.frequency.value = 6000;
    g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    s.connect(f).connect(g).connect(gMusica); s.start(t); s.stop(t + 0.06);
  }
  function tocarPaso(p, n, t, dur) {
    const s = n % 16, compas = Math.floor(n / 16) % 4;
    if (p.bajo[s] === 'x') tono(p.ondaBajo, hz(p.raiz - 24 + semitonos(p.modo, p.acordes[compas])), t, dur * 1.8, p.volBajo);
    const l = p.lead[compas][s];
    if (l !== '.') {
      let m = p.raiz + semitonos(p.modo, parseInt(l, 36));
      if (p.amanecer && AR.vehiculo.z / AR.progreso.meta > 0.66) m += 12;   // más brillante al amanecer
      tono(p.ondaLead, hz(m), t, dur * (p.largo || 1.9), p.volLead);
    }
    if (p.bombo[s] === 'x') bombo(t);
    if (p.hat[s] === 'x') hat(t);
  }
  function musica(estado) {
    const p = estado.pantalla;
    const k = p === 'titulo' || p === 'historia' || p === 'opciones' ? 'menu' : p === 'jugando' || p === 'pausa' ? AR.progreso.indice : null;
    if (k === null) { clave = null; return; }
    if (k !== clave) { clave = k; paso = 0; proxima = ac.currentTime + 0.1; }
    if (p === 'pausa' || !AR.ajustes.musica) return;
    if (proxima < ac.currentTime) proxima = ac.currentTime + 0.05;
    const pista = AR.musica.pistas[k], dur = 60 / pista.bpm / 4;
    while (proxima < ac.currentTime + 0.35) { tocarPaso(pista, paso, proxima, dur); paso++; proxima += dur; }
  }
  const MELODIAS = {
    completado: [523, 659, 784, 1047], final: [523, 659, 784, 1047, 784, 1047],
    perdido: [392, 330, 262, 196], cita: [523, 659, 784, 659, 698, 880, 784, 1047]
  };
  AR.eventos.escuchar('choque', choque);
  AR.eventos.escuchar('pantalla', ({ destino }) => {
    if (ac && MELODIAS[destino]) MELODIAS[destino].forEach((f, i) =>
      nota(f, i * (destino === 'cita' ? 0.45 : 0.16), destino === 'cita' ? 0.5 : 0.2, 'triangle'));
  });
  ['keydown', 'pointerdown', 'touchend'].forEach(t => window.addEventListener(t, crear));
  window.addEventListener('keydown', e => {
    if (e.code !== 'KeyM' || e.repeat) return;
    mudo = !mudo; if (salida) salida.gain.value = mudo ? 0 : 1;
  });
  document.addEventListener('visibilitychange', () => {
    if (ac) document.hidden ? ac.suspend() : ac.resume();
  });
  return {
    actualizar(estado) {
      if (!ac) return;
      musica(estado);
      const andando = estado.pantalla === 'jugando';
      const rel = AR.vehiculo.velocidad / AR.config.AUTO.MAXIMA;
      motor.frequency.value = 45 + rel * 130;
      gMotor.gain.value = andando ? 0.05 + rel * 0.05 : 0;
      gLluvia.gain.value = andando && AR.progreso.actual().efecto === 'tormenta' ? 0.05 : 0;
    },
    aplicar,
    // Nivel de la señal de salida (0 a 1): sirve para comprobar que algo suena.
    medir() {
      if (!ac) return 0;
      const d = new Float32Array(analizador.fftSize); analizador.getFloatTimeDomainData(d);
      return Math.sqrt(d.reduce((a, v) => a + v * v, 0) / d.length);
    },
    estado: () => ac ? ac.state : 'sin iniciar'
  };
})();
