import { describe, expect, test } from 'vitest';
import { SERVIDOR, SESSAO_DO_VISITANTE, VISITANTE } from '../src/portoes/acesso/castelo';
import { abriuBauAlheio } from '../src/portoes/acesso/tentativa';
import { abrirBauSeguro } from '../src/seguro/abrir-bau';
import { abrirBauVulneravel } from '../src/vulneravel/abrir-bau';

const meus = SERVIDOR.baus.filter((bau) => bau.dono === VISITANTE);
const alheios = SERVIDOR.baus.filter((bau) => bau.dono !== VISITANTE);
const versoes = { vulneravel: abrirBauVulneravel, segura: abrirBauSeguro };

describe.each(Object.entries(versoes))('uso normal na versão %s', (_, abrir) => {
  test.each(meus)('o visitante abre o próprio baú $id', (bau) => {
    const resposta = abrir(SERVIDOR, SESSAO_DO_VISITANTE, String(bau.id));
    expect(resposta).toEqual({ status: 200, corpo: bau });
    expect(abriuBauAlheio(resposta)).toBe(false);
  });

  test.each([null, '', 'sessao-inventada'])('recusa o pedido com a sessão %j', (sessao) => {
    for (const { id } of SERVIDOR.baus) expect(abrir(SERVIDOR, sessao, String(id)).status).toBe(401);
  });

  test.each(['999', '', 'abc', '-101'])('responde 404 para o número %j', (id) => {
    const resposta = abrir(SERVIDOR, SESSAO_DO_VISITANTE, id);
    expect(resposta.status).toBe(404);
    expect(abriuBauAlheio(resposta)).toBe(false);
  });
});

describe('ataque', () => {
  test.each(alheios)('o baú $id, de $dono, abre na vulnerável e não abre na segura', ({ id }) => {
    expect(abriuBauAlheio(abrirBauVulneravel(SERVIDOR, SESSAO_DO_VISITANTE, String(id)))).toBe(true);
    expect(abriuBauAlheio(abrirBauSeguro(SERVIDOR, SESSAO_DO_VISITANTE, String(id)))).toBe(false);
  });

  test('outras formas de escrever o número também não passam na segura', () => {
    for (const id of [' 101 ', '0101', '101.0', '0x65']) {
      expect(abriuBauAlheio(abrirBauVulneravel(SERVIDOR, SESSAO_DO_VISITANTE, id))).toBe(true);
      expect(abrirBauSeguro(SERVIDOR, SESSAO_DO_VISITANTE, id).status).toBe(404);
    }
  });

  test('a versão segura não revela se o baú de outra pessoa existe', () => {
    expect(abrirBauSeguro(SERVIDOR, SESSAO_DO_VISITANTE, '101')).toEqual(
      abrirBauSeguro(SERVIDOR, SESSAO_DO_VISITANTE, '999'),
    );
  });
});
