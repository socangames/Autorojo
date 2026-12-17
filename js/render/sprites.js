// x,y: centro de la base en pantalla. m: medio ancho de la ruta a esa distancia.
AR.sprites = (function () {
  function caja(c, x, y, m, color, izq, arriba, ancho, alto) {
    c.fillStyle = color;
    c.fillRect(Math.round(x + izq * m), Math.round(y - arriba * m), Math.ceil(ancho * m), Math.ceil(alto * m));
  }
  return {
    auto(c, x, y, m, color) {
      const r = (col, i, a, w, h) => caja(c, x, y, m, col, i, a, w, h);
      r('#111', -.17, .06, .07, .06); r('#111', .10, .06, .07, .06);
      r(color, -.18, .17, .36, .13); r(color, -.12, .25, .24, .08);
      r('#223', -.10, .23, .20, .05); r('#ff5030', -.16, .13, .06, .03); r('#ff5030', .10, .13, .06, .03);
    },
    edificio(c, x, y, m, n) {
      const r = (col, i, a, w, h) => caja(c, x, y, m, col, i, a, w, h);
      const alto = 1.3 + (n % 3) * .35;
      r(['#c98d5e','#9a6b8f','#d9c6a0'][n % 3], -.45, alto, .9, alto);
      r('#4a3550', -.5, alto + .08, 1, .08);
      for (let p = .45; p < alto; p += .35)
        for (let v = -.33; v < .3; v += .26) r('#2b3150', v, p, .13, .18);
    },
    arbol(c, x, y, m) {
      const r = (col, i, a, w, h) => caja(c, x, y, m, col, i, a, w, h);
      r('#6b4226', -.05, .5, .1, .5); r('#8b5fc4', -.32, .95, .64, .42); r('#a678dc', -.2, 1.12, .4, .2);
    },
    farol(c, x, y, m) {
      const r = (col, i, a, w, h) => caja(c, x, y, m, col, i, a, w, h);
      r('#222733', -.025, 1.1, .05, 1.1); r('#222733', -.1, 1.15, .2, .05); r('#ffe27a', -.07, 1.1, .14, .1);
    }
  };
})();
(function () {
  function r(c, x, y, m, color, i, a, w, h) {
    c.fillStyle = color;
    c.fillRect(Math.round(x + i * m), Math.round(y - a * m), Math.ceil(w * m), Math.ceil(h * m));
  }
  Object.assign(AR.sprites, {
    molino(c, x, y, m) {
      r(c,x,y,m,'#666',-.04,1.3,.08,1.3); r(c,x,y,m,'#ddd',-.4,1.34,.8,.08); r(c,x,y,m,'#ddd',-.04,1.7,.08,.8);
    },
    cactus(c, x, y, m) {
      r(c,x,y,m,'#2f7d4a',-.06,.9,.12,.9); r(c,x,y,m,'#2f7d4a',-.25,.65,.5,.08);
      r(c,x,y,m,'#2f7d4a',-.25,.85,.08,.2); r(c,x,y,m,'#2f7d4a',.17,.8,.08,.15);
    },
    roca(c, x, y, m) { r(c,x,y,m,'#7d6b5d',-.22,.22,.44,.22); r(c,x,y,m,'#9a8776',-.12,.34,.24,.12); },
    palmera(c, x, y, m) {
      r(c,x,y,m,'#8a5a32',-.04,1.2,.08,1.2); r(c,x,y,m,'#2f8f4e',-.35,1.3,.7,.1);
      r(c,x,y,m,'#2f8f4e',-.2,1.42,.4,.12); r(c,x,y,m,'#2f8f4e',-.42,1.2,.14,.12); r(c,x,y,m,'#2f8f4e',.28,1.2,.14,.12);
    },
    meta(c, x, y, m) {
      r(c,x,y,m,'#ddd',-1.25,1.3,.08,1.3); r(c,x,y,m,'#ddd',1.17,1.3,.08,1.3);
      for (let i = 0; i < 24; i++) for (let j = 0; j < 2; j++)
        r(c,x,y,m,(i + j) % 2 ? '#111' : '#fff', -1.2 + i * .1, 1.3 - j * .1, .1, .1);
    }
  });
})();
