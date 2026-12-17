AR.eventos = (function () {
  const oyentes = {};
  return {
    escuchar(nombre, fn) { (oyentes[nombre] = oyentes[nombre] || []).push(fn); },
    emitir(nombre, datos) { (oyentes[nombre] || []).forEach(fn => fn(datos)); }
  };
})();
