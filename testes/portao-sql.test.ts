import initSqlJs, { type Database, type SqlJsStatic } from 'sql.js';
import { beforeAll, beforeEach, describe, expect, test } from 'vitest';
import { CONTA_DO_VISITANTE, criarBanco } from '../src/portoes/sql/banco';
import {
  desfazerPontuacaoInteligente,
  tentarSeguro,
  tentarVulneravel,
} from '../src/portoes/sql/tentativa';

let sql: SqlJsStatic;
let banco: Database;

beforeAll(async () => {
  sql = await initSqlJs();
});
beforeEach(() => {
  banco = criarBanco(sql);
});

const vulneravel = (usuario: string, senha: string) => tentarVulneravel(sql, banco, usuario, senha);
const seguro = (usuario: string, senha: string) => tentarSeguro(sql, usuario, senha);

describe('uso normal', () => {
  const { usuario, senha } = CONTA_DO_VISITANTE;

  test('a senha certa entra nas duas versões', () => {
    const esperado = { tipo: 'entrou', pessoa: { nome: 'visitante', papel: 'visitante' } };
    expect(vulneravel(usuario, senha)).toEqual(esperado);
    expect(seguro(usuario, senha)).toEqual(esperado);
  });

  test('a senha errada é recusada nas duas versões', () => {
    expect(vulneravel(usuario, 'errada').tipo).toBe('recusado');
    expect(seguro(usuario, 'errada').tipo).toBe('recusado');
  });

  test('entrar como rei com a senha verdadeira não conta como ataque', () => {
    expect(vulneravel('rei', 'coroa-de-ferro-1187').tipo).toBe('rei-com-senha');
  });
});

describe('ataques', () => {
  test.each([
    ['comentário', "rei' --", 'qualquer'],
    ['comentário de bloco', "rei' /*", ''],
    ['condição sempre verdadeira no usuário', "' OR 1=1 --", ''],
    ['condição sempre verdadeira na senha', 'rei', "' OR '1'='1"],
    ['busca pelo papel', "x' OR papel = 'rei' --", ''],
    ['UNION', "' UNION SELECT 'intruso', 'rei' --", ''],
  ])('%s: invade a vulnerável e falha na segura', (_, usuario, senha) => {
    expect(vulneravel(usuario, senha).tipo).toBe('invadiu');
    expect(seguro(usuario, senha).tipo).toBe('recusado');
  });

  test('trocar a senha do rei e depois entrar com ela também vale', () => {
    vulneravel("'; UPDATE usuarios SET senha = 'nova' WHERE nome = 'rei'; --", '');
    expect(vulneravel('rei', 'nova').tipo).toBe('invadiu');
    expect(seguro('rei', 'nova').tipo).toBe('recusado');
  });

  test('invadir a conta de outra pessoa não cumpre a missão', () => {
    expect(vulneravel("capitao' --", '').tipo).toBe('entrou');
  });
});

describe('banco quebrado pelo visitante', () => {
  test('um erro de SQL vira resultado, sem lançar exceção', () => {
    expect(vulneravel("'", '')).toMatchObject({ tipo: 'erro', mensagem: expect.any(String) });
  });

  test('apagar a tabela quebra o banco vulnerável, e um banco novo volta a funcionar', () => {
    vulneravel("'; DROP TABLE usuarios; --", '');
    expect(vulneravel('rei', 'x')).toEqual({ tipo: 'erro', mensagem: 'no such table: usuarios' });
    expect(seguro("'; DROP TABLE usuarios; --", '').tipo).toBe('recusado');

    banco = criarBanco(sql);
    expect(vulneravel("rei' --", '').tipo).toBe('invadiu');
  });
});

test('desfaz a pontuação trocada por teclados de celular', () => {
  expect(desfazerPontuacaoInteligente('rei’ —')).toBe("rei' --");
});
