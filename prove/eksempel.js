// Bare til prøvesiden: oppdiktede navn og tall, som om det er morgenen 10. mars 2028. Ingenting hentes fra eller lagres i databasen
{
  const runder = { 4: [94, 18], 6: [97, 20], 7: [92, 19], 9: [93, 18] };
  const tall = [
    [0, 0, 0, 0],
    [-9, -4, -11, -6],
    [6, 3, -2, 5],
    [-3, 2, 1, -5],
    [12, 9, 4, 10],
    [2, -6, -7, null],
    [-14, -12, -10, -13],
    [0, 0, 0, 0],
    [8, 14, 6, 11],
    [null, null, 3, 1],
  ];
  window.EKSEMPEL = {
    naa: Date.UTC(2028, 2, 10, 1),
    jeg: 'eks/3',
    spillere: tall.map((t, i) => ({
      sti: 'eks/' + i,
      navn: `Spiller ${i + 1}`,
      runder: Object.fromEntries(
        Object.entries(runder).flatMap(([d, [b, s]], j) =>
          t[j] === null ? [] : [[d, { hcp: '15', brutto: String(b + t[j]), slag: String(s) }]],
        ),
      ),
    })),
  };
}
