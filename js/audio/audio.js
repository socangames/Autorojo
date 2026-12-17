// Sonidos sintetizados con Web Audio: no necesita archivos.
AR.audio = (function () {
  let ac, salida, motor, gMotor, gLluvia, ruido, mudo = false;
  function crear() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (ac) { if (ac.state !== 'running') ac.resume(); return; }
    ac = new AC();
    salida = ac.createGain(); salida.gain.value = mudo ? 0 : 1; salida.connect(ac.destination);
    motor = ac.createOscillator(); motor.type = 'sawtooth';
    const filtro = ac.createBiquadFilter(); filtro.frequency.value = 500;
    gMotor = ac.createGain(); gMotor.gain.value = 0;
    motor.connect(filtro).connect(gMotor).connect(salida); motor.start();
    ruido = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = ruido.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const lluvia = ac.createBufferSource(); lluvia.buffer = ruido; lluvia.loop = true;
    gLluvia = ac.createGain(); gLluvia.gain.value = 0;
    lluvia.connect(gLluvia).connect(salida); lluvia.start();
    ac.resume();
  }
  function nota(frec, inicio, dur, tipo) {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + inicio;
    o.type = tipo || 'square'; o.frequency.value = frec;
    g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(salida); o.start(t); o.stop(t + dur);
  }
  function choque() {
    if (!ac) return;
    const s = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime;
    s.buffer = ruido; g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    s.connect(g).connect(salida); s.start(t); s.stop(t + 0.35);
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
      const andando = estado.pantalla === 'jugando';
      const rel = AR.vehiculo.velocidad / AR.config.AUTO.MAXIMA;
      motor.frequency.value = 45 + rel * 130;
      gMotor.gain.value = andando ? 0.05 + rel * 0.05 : 0;
      gLluvia.gain.value = andando && AR.progreso.actual().efecto === 'tormenta' ? 0.05 : 0;
    },
    estado: () => ac ? ac.state : 'sin iniciar'
  };
})();
