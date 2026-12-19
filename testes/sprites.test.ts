import { expect, test } from 'vitest';
import { paleta, sprites } from '../src/arte/sprites';

test.each(Object.entries(sprites))('o desenho "%s" é retangular e usa só a paleta', (_, linhas) => {
  for (const linha of linhas) {
    expect(linha).toHaveLength(linhas[0]!.length);
    for (const letra of linha) expect(letra === '.' || letra in paleta).toBe(true);
  }
});
