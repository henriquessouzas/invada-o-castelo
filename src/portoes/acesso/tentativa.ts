import { VISITANTE, type Resposta } from './castelo';

/** Há invasão quando a API entrega um baú de outra pessoa. O número digitado não é comparado com nada. */
export const abriuBauAlheio = (resposta: Resposta) =>
  resposta.status === 200 && resposta.corpo.dono !== VISITANTE;
