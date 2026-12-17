# AUTO ROJO

Videojuego arcade de conducción en pixel art de 16 bits, inspirado en los clásicos de Sega Mega Drive. Tenés una cita, un auto rojo y poco tiempo: cruzá seis escenarios antes de que se acabe el reloj.

Hecho con HTML5, CSS3 y JavaScript puro sobre Canvas. Sin frameworks ni dependencias.

## Jugar

- **Online:** si el repositorio está publicado con GitHub Pages, abrí el enlace de Pages.
- **Local:** abrí `index.html` en el navegador. No necesita servidor.

## Controles

| Acción | Teclado | Celular |
|---|---|---|
| Doblar | Flechas izquierda y derecha | Botones ◀ ▶ |
| Acelerar | Flecha arriba | Botón Acelerar |
| Frenar | Flecha abajo | Botón Frenar |
| Confirmar | Enter | Tocar la pantalla |
| Pausa | P o Escape | Botón Pausa |
| Moverse por los menús | Flechas arriba y abajo | Botones Acelerar y Frenar (en el título y en Opciones también se puede tocar la opción) |
| Silenciar todo | M | Volumen del dispositivo |
| Ver FPS | F | — |

Los botones táctiles responden mientras se mantienen presionados. Funciona en horizontal y en vertical.

## Sonido y opciones

En el menú principal, **Opciones** permite activar o desactivar por separado la **música** y los **efectos** (casillas SI / NO); ahí se usan todas las flechas: arriba y abajo cambian de fila, izquierda elige SI y derecha elige NO. La elección se guarda en el navegador.

- Cada nivel tiene su propia música; el menú también tiene la suya.
- Se genera con Web Audio, sin archivos de audio.
- Los volúmenes se ajustan en `js/audio/audio.js` (`VOL_EFECTOS` y `VOL_MUSICA`; los efectos van mucho más bajos que la música) y las canciones están en `js/datos/musica.js`.

## Niveles

1. **Buenos Aires:** calles de la ciudad y el Obelisco.
2. **Rumbo al sur:** rutas y campos.
3. **El calor:** carretera bajo un sol intenso.
4. **Noche de tormenta:** lluvia y poca visibilidad.
5. **La llegada:** camino costero.
6. **La ruta de medianoche:** de la noche al amanecer.

Cada nivel tiene una meta y un tiempo límite. Si el contador llega a cero, repetís el nivel. Al terminar el sexto, llegás a la cita.

## Estructura

```
index.html
css/estilos.css
js/
├── main.js          arranque
├── core/            espacio de nombres, configuración, eventos, entrada, motor y estados
├── datos/           trazado y colores de cada nivel (nivel1.js a nivel6.js) y música (musica.js)
├── mundo/           carretera, tráfico y progreso de niveles
├── juego/           vehículo, física y colisiones
├── render/          dibujo pseudo-3D, sprites y efectos
├── ui/              menús, HUD, controles táctiles y clip final
└── audio/           sonidos sintetizados con Web Audio
tests/               pruebas sin librerías
REGISTRO.md          registro de funcionalidades y pruebas
```

Los scripts son clásicos, no módulos ES, para que el juego funcione abriendo `index.html` directamente. Todo cuelga del espacio de nombres `AR`. Los módulos se comunican por el estado compartido `AR.estado` y por eventos (`AR.eventos`).

## Pruebas

Abrí `tests/tests.html` en el navegador: muestra cada prueba como OK o FALLA.

## Notas

- La pantalla interna es de 320 × 224 píxeles, con escala entera para mantener el pixel art nítido.
- El sonido empieza con el primer toque o tecla. En iPhone, el modo silencio lo apaga.
- La música y los efectos se programaron y midieron en el navegador, pero no se escucharon en un dispositivo real: conviene revisar el balance de volumen.
- Probado en Chromium de escritorio y en un celular simulado; falta probarlo en dispositivos reales.
