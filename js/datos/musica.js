// Una pista por nivel (0 a 5) y una para los menús.
// lead: 4 compases de 16 pasos; cada carácter es un grado de la escala ('.' = silencio).
// acordes: grado de la raíz del bajo en cada compás. bajo, bombo y hat: 'x' = suena.
(function () {
  const MAYOR = [0, 2, 4, 5, 7, 9, 11], MENOR = [0, 2, 3, 5, 7, 8, 10], FRIGIO = [0, 1, 4, 5, 7, 8, 10];
  const DEL_NIVEL = { menor6: [0, 2, 3, 5, 7, 8, 10] };
  AR.musica = { pistas: {
    menu: { bpm: 112, raiz: 60, modo: MAYOR, acordes: [0, 5, 3, 4], ondaLead: 'square', volLead: 0.07, ondaBajo: 'triangle', volBajo: 0.3,
      bajo: 'x...x.x.x...x.x.', bombo: 'x...x...x...x...', hat: '..x...x...x...x.',
      lead: ['2.4.7.4.2.4.7.9.', '5.7.9.7.5.7.9.7.', '3.5.7.5.3.5.7.5.', '4.6.8.6.4.6.8.6.'] },
    0: { bpm: 132, raiz: 60, modo: MAYOR, acordes: [0, 4, 5, 3], ondaLead: 'square', volLead: 0.08, ondaBajo: 'square', volBajo: 0.1,
      bajo: 'x.x.x.x.x.x.x.x.', bombo: 'x...x...x...x...', hat: 'x.x.x.x.x.x.x.x.',
      lead: ['7.4.7.9.7.4.2.4.', '8.6.8.6.4.6.8.6.', '9.7.9.7.5.7.9.7.', '7.5.7.5.3.5.7.8.'] },
    1: { bpm: 116, raiz: 67, modo: MAYOR, acordes: [0, 3, 4, 0], ondaLead: 'triangle', volLead: 0.22, ondaBajo: 'triangle', volBajo: 0.3,
      bajo: 'x..x..x.x..x..x.', bombo: 'x.....x.x.....x.', hat: '..x...x...x...x.',
      lead: ['4.2.0.2.4.4.2.0.', '7.5.3.5.7.7.5.3.', '8.6.4.6.8.8.6.4.', '7.4.2.4.7...4...'] },
    2: { bpm: 108, raiz: 62, modo: FRIGIO, acordes: [0, 0, 1, 0], ondaLead: 'square', volLead: 0.07, ondaBajo: 'triangle', volBajo: 0.3,
      bajo: 'x.xx.x.xx.xx.x.x', bombo: 'x..x..x.x..x..x.', hat: '..x.x...x.x.....',
      lead: ['0.2.3.4.3.2.0.2.', '4.3.4.7.4.3.2.3.', '5.3.1.3.5.3.1.3.', '2.3.4.3.2.1.0...'] },
    3: { bpm: 92, raiz: 69, modo: MENOR, acordes: [0, 5, 3, 4], ondaLead: 'triangle', volLead: 0.24, largo: 6, ondaBajo: 'sawtooth', volBajo: 0.09,
      bajo: 'x.x.....x.x.....', bombo: 'x.......x.......', hat: '....x.......x...',
      lead: ['4...2...0...2...', '5...7...9...7...', '3...5...7...5...', '4...6...8...6...'] },
    4: { bpm: 124, raiz: 62, modo: MAYOR, acordes: [0, 2, 3, 4], ondaLead: 'square', volLead: 0.08, ondaBajo: 'triangle', volBajo: 0.3,
      bajo: 'x.x.x.x.x.x.x.x.', bombo: 'x...x...x...x...', hat: 'x.x.x.x.x.x.x.x.',
      lead: ['4.2.0.2.4.7.4.2.', '6.4.2.4.6.4.2.4.', '7.5.3.5.7.5.3.5.', '8.6.4.6.8.9.8.6.'] },
    5: { bpm: 100, raiz: 62, modo: DEL_NIVEL.menor6, acordes: [0, 5, 3, 4], ondaLead: 'triangle', volLead: 0.22, largo: 3, ondaBajo: 'triangle', volBajo: 0.3, amanecer: true,
      bajo: 'x.......x...x...', bombo: 'x.......x...x...', hat: '..x...x...x...x.',
      lead: ['0.2.4.2.0.2.4.2.', '5.7.9.7.5.7.9.7.', '3.5.7.5.3.5.7.5.', '4.6.8.6.4.6.8.6.'] }
  } };
})();
