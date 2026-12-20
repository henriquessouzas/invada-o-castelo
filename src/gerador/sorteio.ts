/**
 * Sorteio com semente, usando o algoritmo mulberry32.
 * A mesma semente sempre produz a mesma sequência, então uma missão pode ser repetida.
 * Ele não é imprevisível o bastante para segurança, e não precisa ser: só escolhe cenários.
 */
export function criarSorteio(semente: number) {
  let estado = semente >>> 0;

  /** Devolve um número entre 0 (incluído) e 1 (excluído). */
  function proximo() {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  const inteiro = (minimo: number, maximo: number) =>
    minimo + Math.floor(proximo() * (maximo - minimo + 1));

  const escolher = <T>(lista: readonly T[]): T => lista[inteiro(0, lista.length - 1)]!;

  /** Embaralhamento de Fisher-Yates, sem alterar a lista original. */
  function embaralhar<T>(lista: readonly T[]): T[] {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = inteiro(0, i);
      [copia[i], copia[j]] = [copia[j]!, copia[i]!];
    }
    return copia;
  }

  return { inteiro, escolher, embaralhar };
}

export type Sorteio = ReturnType<typeof criarSorteio>;
