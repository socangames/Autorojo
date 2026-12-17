# Registro AUTO ROJO

## Etapa 1 (pendiente de tu aprobación) - 15/12/2026
Implementado: pantalla inicial, Canvas 320x224 con escala entera, bucle a paso fijo,
estados (titulo, jugando, pausa), teclado, tocar el canvas para confirmar,
pausa al ocultar la pestaña, FPS con F.
Previsto, sin implementar: botones táctiles (usarán AR.input.presionar/soltar, fuera de #pantalla).

## Archivos (guardar respetando las carpetas dentro de auto-rojo/)
index.html, REGISTRO.md, css/estilos.css
js/main.js
js/core/: namespace.js, config.js, eventos.js, input.js, motor.js
js/render/renderer.js, js/ui/menus.js
tests/: tests.html, tests.js

## Pruebas realizadas
- tests.js en Node: 15/15 OK (estados, input, delta máximo, cálculo de escala).
- Chromium 1280x720 desde file://: carga sin errores; Enter, P y Escape cambian de estado.

## Sin probar
Android, iPhone/Safari, Firefox, orientación en equipos reales, FPS sostenidos.

## Etapa 2: prototipo jugable (pendiente de tu aprobación)
Nuevos: js/datos/nivel1.js, js/mundo/carretera.js, js/juego/vehiculo.js, js/juego/fisica.js, js/ui/hud.js, js/ui/controles.js (no estaba en el árbol original).
Modificados: config, motor, renderer, menus, main, index.html, estilos.css, tests.
Funciona: curvas, pendientes, manejo, freno por salirse del asfalto, HUD, 4 botones táctiles y pausa.
El circuito se repite. Faltan tráfico, choques, meta y audio.
Pruebas: 17/17 en Node; Chromium móvil 844x390 desde file://, mantener Acelerar acelera, sin errores.
Sin probar: celulares reales, multitoque real, vertical con botones, Safari, Firefox, FPS.

Ajuste: fuerza en curvas de 0.35 a 0.22 (config.js).

Ajuste: fuerza en curvas 0.22 -> 0.31 (config.js).

## Etapa 4: decorado y tráfico (pendiente de tu aprobación)
Nuevos: js/mundo/trafico.js, js/render/sprites.js (no estaba en el árbol original).
Modificados: renderer, motor, main, index.html, tests.
Funciona: edificios, jacarandás, faroles y 14 autos, con profundidad y ocultamiento en lomas.
Sin choques todavía (etapa 5): los autos se atraviesan.
Pruebas: 18/18 en Node; Chromium móvil 844x390 sin errores. Sin probar en celulares reales ni FPS.

## Etapa 5: choques (pendiente de tu aprobación)
Nuevo: js/juego/colisiones.js. Modificados: vehiculo, carretera, renderer, motor, index.html, tests.
Funciona: alcanzar un auto baja la velocidad; chocar un edificio, árbol o farol te frena y devuelve a la ruta.
Limitación: el tráfico que viene de atrás te atraviesa.
Pruebas: 21/21 en Node; Chromium móvil sin errores. Sin probar en celulares reales.

## Etapa 6: HUD y menús (pendiente de tu aprobación)
Modificados: motor, menus, renderer, hud, tests.
Funciona: título, historia, pausa (continuar, reiniciar, menú) y barra de avance de la vuelta.
Cambio de comportamiento: ahora hay una pantalla de historia entre el título y el juego.
La meta y el paso de nivel quedan para la etapa 7.
Pruebas: 24/24 en Node; Chromium de escritorio sin errores. Sin probar en celulares reales.

## Etapa 7, parte 1: niveles 1 a 3 (pendiente de tu aprobación)
Nuevos: js/datos/nivel2.js, js/datos/nivel3.js, js/mundo/niveles.js.
Modificados: carretera, trafico, colisiones, sprites, renderer, hud, menus, motor, main, index.html, tests.
Funciona: meta, pantalla de nivel completado con tiempo, paso al siguiente. Cada nivel dura unos 35-40 s.
Faltan los niveles 4 a 6 (etapa 7, parte 2) y el audio y efectos (etapa 8).
Pruebas: 31/31 en Node; Chromium de escritorio sin errores. Sin probar en celulares reales.

## Etapa 7, parte 2: niveles 4 a 6 y cuenta regresiva
Nuevos: js/datos/nivel4.js, nivel5.js, nivel6.js, js/render/efectos.js.
Modificados: niveles, sprites, colisiones, renderer, hud, menus, motor, index.html, tests.
Funciona: 6 niveles, lluvia, costa, amanecer gradual, tiempo límite, derrota y reintento.
Falta el audio (etapa 8).
Pruebas: 39/39 en Node; Chromium de escritorio sin errores. Sin probar: celulares reales, FPS con lluvia, dificultad jugando de punta a punta.

## Final del juego
Nuevo: js/ui/cita.js. Modificados: motor, menus, renderer, vehiculo, index.html, tests.
Funciona: cartel de felicitaciones tras el nivel 6, clip de la cita de 4 s y vuelta al título.
Falta el audio (etapa 8).
Pruebas: 41/41 en Node; Chromium de escritorio sin errores. Sin probar en celulares reales.

## Etapa 8: audio
Nuevo: js/audio/audio.js. Modificados: motor, index.html.
Funciona: motor según velocidad, choque, lluvia, melodías de nivel, derrota, final y cita. Tecla M silencia.
Pruebas: 41/41 en Node; en Chromium el audio se inicia sin errores. No se escuchó ni se probó en celulares.

Ajuste: en el auto va solo el conductor (vehiculo.js).

## Etapa 8, ajuste: música y opciones de sonido
Nuevos: js/datos/musica.js.
Modificados: audio, config (AR.ajustes), input (posición del toque), motor, menus, index.html, tests.
Funciona: efectos 40% más bajos, música propia en cada nivel y en los menús, menú principal con JUGAR y OPCIONES, opciones con música SI/NO y efectos SI/NO (teclado y táctil), elección guardada en el navegador.
Cambio de comportamiento: el título ya no arranca con cualquier toque; hay que elegir JUGAR.
Pruebas: 53/53 en Node; Chromium: música audible en menú y 6 niveles, silencio al desactivarla, menús táctiles en celular simulado. No se escuchó en dispositivos reales.

## Ajuste: menús y volumen de efectos
Modificados: motor (menú de pausa), audio, tests, README.
Menú principal, pausa y demás menús se mueven con arriba y abajo; en Opciones también izquierda (SI) y derecha (NO).
Efectos: volumen 0.6 a 0.18 (70% menos).
Pruebas: 55/55 en Node; en Chromium la pausa se mueve solo con arriba y abajo; efectos medidos 4 veces más bajos que la música.
