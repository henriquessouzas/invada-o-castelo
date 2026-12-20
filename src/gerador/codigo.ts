// O código da missão é a semente escrita com 6 caracteres de um alfabeto de 32 símbolos.
// Ficam de fora I, L, O e U, que se confundem com 1, 0 e V na hora de digitar.
const ALFABETO = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const TAMANHO = 6;
export const MAIOR_SEMENTE = ALFABETO.length ** TAMANHO - 1;

export function formatarCodigo(semente: number) {
  let codigo = '';
  for (let resto = semente, i = 0; i < TAMANHO; i++, resto = Math.floor(resto / ALFABETO.length)) {
    codigo = ALFABETO[resto % ALFABETO.length] + codigo;
  }
  return codigo;
}

/** Aceita minúsculas, espaços, hífens e as letras parecidas. Devolve null se não for válido. */
export function lerCodigo(texto: string): number | null {
  const limpo = texto
    .trim()
    .toUpperCase()
    .replace(/[\s-]/g, '')
    .replace(/[IL]/g, '1')
    .replace(/O/g, '0');
  if (limpo.length < 1 || limpo.length > TAMANHO) return null;
  let semente = 0;
  for (const letra of limpo) {
    const valor = ALFABETO.indexOf(letra);
    if (valor < 0) return null;
    semente = semente * ALFABETO.length + valor;
  }
  return semente;
}

export const sortearSemente = () => Math.floor(Math.random() * (MAIOR_SEMENTE + 1));
