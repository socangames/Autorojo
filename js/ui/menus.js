AR.menus = (function () {
  // Fuente propia 3x5: cada dígito es una fila de 3 bits.
  const F = {
    A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',G:'34553',I:'72227',J:'11152',
    L:'44447',M:'57755',N:'65555',O:'25552',P:'65644',R:'65655',S:'34216',T:'72222',U:'55557',
    Z:'71247',H:'55755','!':'22202',Y:'55222',K:'55655',V:'55552','0':'75557','1':'26227','2':'61247','3':'61216','4':'55711','5':'74616',
    '6':'34757','7':'71222','8':'75757','9':'75716',':':'02020','.':'00002',' ':'00000'
  };
  function texto(ctx, t, y, escala, color) {
    textoEn(ctx, t, Math.round((AR.config.ANCHO - (t.length * 4 - 1) * escala) / 2), y, escala, color);
  }
  function textoEn(ctx, t, x, y, escala, color) {
    ctx.fillStyle = color;
    for (const letra of t) {
      const g = F[letra] || F[' '];
      for (let f = 0; f < 5; f++)
        for (let c = 0; c < 3; c++)
          if (+g[f] & (4 >> c)) ctx.fillRect(x + c * escala, y + f * escala, escala, escala);
      x += 4 * escala;
    }
  }
  // Filas tocables de cada menú: primera fila (y), separación y cantidad.
  const FILAS = { titulo: [141, 32, 2], opciones: [71, 32, 3] };
  function fila(pantalla, y) {
    const [inicio, paso, cuantas] = FILAS[pantalla], n = Math.floor((y - inicio) / paso);
    return n >= 0 && n < cuantas ? n : -1;
  }
  function casilla(ctx, x, y, texto, activa) {
    ctx.fillStyle = activa ? '#ffd23f' : '#666'; ctx.fillRect(x, y - 4, 52, 23);
    if (!activa) { ctx.fillStyle = '#24202e'; ctx.fillRect(x + 2, y - 2, 48, 19); }
    textoEn(ctx, texto, x + (52 - (texto.length * 4 - 1) * 3) / 2, y, 3, activa ? '#1b1464' : '#999');
  }
  function fondo(ctx) {
    [['#1b1464', 0, 60], ['#5b2a86', 60, 35], ['#c2397a', 95, 25], ['#ff7a45', 120, 20], ['#24202e', 140, 84]]
      .forEach(([c, y, h]) => { ctx.fillStyle = c; ctx.fillRect(0, y, 320, h); });
    ctx.fillStyle = '#ffd23f';
    for (let y = 148; y < 224; y += 24) ctx.fillRect(158, y, 4, 12);
  }
  function dibujar(ctx, estado) {
    if (['titulo', 'historia', 'opciones'].includes(estado.pantalla)) fondo(ctx);
    const parpadeo = Math.floor(estado.tiempo * 2) % 2 === 0;
    if (estado.pantalla === 'titulo') {
      texto(ctx, 'AUTO ROJO', 40, 7, '#000');
      texto(ctx, 'AUTO ROJO', 37, 7, '#ff2e2e');
      texto(ctx, 'TENES UNA CITA', 96, 2, '#fff');
      ctx.fillStyle = '#24202e'; ctx.fillRect(70, 138, 180, 74);
      ['JUGAR', 'OPCIONES'].forEach((o, n) => texto(ctx, o, 150 + n * 32, 3, n === estado.opcion ? '#ffd23f' : '#aaa'));
    } else if (estado.pantalla === 'opciones') {
      texto(ctx, 'OPCIONES', 20, 5, '#000'); texto(ctx, 'OPCIONES', 18, 5, '#fff');
      [['MUSICA', AR.ajustes.musica], ['EFECTOS', AR.ajustes.efectos]].forEach(([nombre, si], n) => {
        const y = 80 + n * 32, elegida = n === estado.opcion;
        if (elegida) { ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(0, y - 8, 320, 31); }
        textoEn(ctx, nombre + ':', 14, y, 3, elegida ? '#ffd23f' : '#fff');
        casilla(ctx, 176, y, 'SI', si); casilla(ctx, 236, y, 'NO', !si);
      });
      ctx.fillStyle = '#24202e'; ctx.fillRect(0, 140, 320, 84);
      texto(ctx, 'VOLVER', 144, 3, estado.opcion === 2 ? '#ffd23f' : '#aaa');
      texto(ctx, 'FLECHAS Y ENTER O TOCA', 196, 2, '#fff');
    } else if (estado.pantalla === 'historia') {
      ['HOY TENES UNA CITA', 'SUBITE AL AUTO ROJO', 'CRUZA BUENOS AIRES', 'Y NO LLEGUES TARDE']
        .forEach((l, n) => texto(ctx, l, 35 + n * 22, 2, '#fff'));
      if (parpadeo) texto(ctx, 'ENTER O TOCA', 170, 3, '#ffd23f');
    } else if (estado.pantalla === 'pausa') {
      ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(0, 0, 320, 224);
      texto(ctx, 'PAUSA', 40, 6, '#fff');
      ['CONTINUAR', 'REINICIAR', 'MENU'].forEach((o, n) =>
        texto(ctx, o, 96 + n * 26, 3, n === estado.opcion ? '#ffd23f' : '#888'));
      texto(ctx, 'FLECHAS Y ENTER O TOCA', 196, 2, '#fff');
    }
    if (estado.pantalla === 'completado') {
      ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(0, 0, 320, 224);
      texto(ctx, 'NIVEL COMPLETADO', 50, 4, '#ffd23f');
      texto(ctx, 'TIEMPO ' + Math.floor(estado.tiempoJuego), 90, 3, '#fff');
      texto(ctx, 'SIGUIENTE: ' + AR.niveles[AR.progreso.indice + 1].nombre, 130, 2, '#fff');
      texto(ctx, 'ENTER O TOCA', 170, 3, '#fff');
    }
    if (estado.pantalla === 'perdido') {
      ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(0, 0, 320, 224);
      texto(ctx, 'SIN TIEMPO', 50, 6, '#ff2e2e');
      texto(ctx, 'PERDISTE LA CITA', 100, 2, '#fff');
      texto(ctx, 'ENTER O TOCA', 170, 3, '#fff');
    }
    if (estado.pantalla === 'final') {
      ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillRect(0, 0, 320, 224);
      texto(ctx, 'FELICITACIONES !!', 45, 4, '#ffd23f');
      texto(ctx, 'LLEGASTE A LA CITA', 90, 3, '#fff');
      texto(ctx, 'A TIEMPO!', 115, 3, '#fff');
      texto(ctx, 'ENTER O TOCA', 175, 3, '#ff6f8a');
    }
    if (estado.depurar) texto(ctx, 'FPS ' + estado.fps, 4, 1, '#0f0');
  }
  return { dibujar, texto, fila };
})();
