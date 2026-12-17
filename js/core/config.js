AR.ajustes = { musica: true, efectos: true };

AR.config = {
  ANCHO: 320,
  ALTO: 224,
  PASO: 1 / 60,      // segundos por actualización
  MAX_DELTA: 0.25,   // evita saltos tras una pausa del navegador
  AUTO: { MAXIMA: 12000, ACELERACION: 3500, FRENO: 9000, ROCE: 1500, GIRO: 2.2, CENTRIFUGA: 0.31 },
  TECLAS: {
    ArrowLeft: 'izquierda', ArrowRight: 'derecha', ArrowUp: 'acelerar', ArrowDown: 'frenar',
    Enter: 'confirmar', Escape: 'pausa', KeyP: 'pausa', KeyF: 'depurar'
  }
};
