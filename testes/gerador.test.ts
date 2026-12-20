import initSqlJs, { type SqlJsStatic } from 'sql.js';
import { beforeAll, describe, expect, test } from 'vitest';
import { formatarCodigo, lerCodigo, MAIOR_SEMENTE } from '../src/gerador/codigo';
import { gerarMissaoSql, MOLDES } from '../src/gerador/missoes-sql';
import { criarSorteio } from '../src/gerador/sorteio';
import {
  criarBancoDaMissao,
  tentarMissaoSegura,
  tentarMissaoVulneravel,
} from '../src/portoes/sql/missoes/executar';
import { prepararConsultaSegura } from '../src/seguro/consulta-por-modelo';

let sql: SqlJsStatic;
beforeAll(async () => {
  sql = await initSqlJs();
});

describe('sorteio e código', () => {
  test('a mesma semente gera a mesma sequência e a mesma missão', () => {
    const a = criarSorteio(42);
    const b = criarSorteio(42);
    expect([a.inteiro(0, 1000), a.inteiro(0, 1000)]).toEqual([b.inteiro(0, 1000), b.inteiro(0, 1000)]);
    expect(gerarMissaoSql(123456)).toEqual(gerarMissaoSql(123456));
  });

  test('o código volta para a mesma semente', () => {
    for (const semente of [0, 31, 32, 123456, MAIOR_SEMENTE]) {
      const codigo = formatarCodigo(semente);
      expect(codigo).toMatch(/^[0-9A-HJKMNP-TV-Z]{6}$/);
      expect(lerCodigo(codigo.toLowerCase())).toBe(semente);
    }
    expect(lerCodigo(' 2n9-c ')).toBe(lerCodigo('2N9C'));
    // Letras parecidas com números contam como os números.
    expect(lerCodigo('O1L')).toBe(lerCodigo('011'));
  });

  test.each(['', 'ABCDEFG', "rei' --", '12.5', 'UUU'])('recusa o código inválido "%s"', (texto) => {
    expect(lerCodigo(texto)).toBeNull();
  });
});

describe('consulta segura gerada a partir do modelo', () => {
  test('troca cada campo por ? e mantém as partes fixas', () => {
    const { consulta, parametros } = prepararConsultaSegura(
      "SELECT a FROM t WHERE n = '{usuario}' AND id = {numero} AND b LIKE '%{busca}%'",
      { usuario: "rei' --", numero: '7', busca: 'capa' },
    );
    expect(consulta).toBe("SELECT a FROM t WHERE n = ? AND id = ? AND b LIKE '%' || ? || '%'");
    expect(parametros).toEqual(["rei' --", '7', 'capa']);
  });
});

// Cada molde é testado com 150 sementes diferentes.
const SEMENTES_POR_MOLDE = 150;

describe.each(MOLDES.map((molde, indice) => [molde, indice] as const))('molde %s', (molde, indice) => {
  const missoes = Array.from({ length: SEMENTES_POR_MOLDE }, (_, i) =>
    gerarMissaoSql(indice + i * MOLDES.length * 7919),
  );

  test('a semente escolhe este molde', () => {
    expect(missoes.every((missao) => missao.molde === molde)).toBe(true);
  });

  test('as missões variam', () => {
    expect(new Set(missoes.map((missao) => JSON.stringify(missao.tabelas))).size).toBeGreaterThan(100);
  });

  test('o uso normal funciona nas duas versões, e o ataque só na vulnerável', () => {
    for (const missao of missoes) {
      const banco = criarBancoDaMissao(sql, missao);
      const { normal, ataque } = missao.exemplos;
      const contexto = `missão ${missao.codigo}`;

      const normalVulneravel = tentarMissaoVulneravel(sql, banco, missao, normal);
      const normalSeguro = tentarMissaoSegura(sql, missao, normal);
      expect(normalVulneravel, contexto).toMatchObject({ tipo: 'tabela', situacao: 'normal' });
      expect(normalSeguro, contexto).toEqual(normalVulneravel);
      if (normalSeguro.tipo === 'tabela') expect(normalSeguro.tabela.linhas.length, contexto).toBeGreaterThan(0);

      expect(tentarMissaoVulneravel(sql, banco, missao, ataque), contexto).toMatchObject({
        tipo: 'tabela',
        situacao: 'invadiu',
      });
      expect(tentarMissaoSegura(sql, missao, ataque), contexto).toMatchObject({
        tipo: 'tabela',
        situacao: 'normal',
      });
      banco.close();
    }
  });
});

describe('outros caminhos também cumprem a missão', () => {
  const missaoDe = (molde: string) =>
    Array.from({ length: 40 }, (_, i) => gerarMissaoSql(i)).find((missao) => missao.molde === molde)!;

  test('parênteses: buscar pelo papel em vez do nome', () => {
    const missao = missaoDe('parenteses');
    if (missao.molde !== 'parenteses') throw new Error('molde errado');
    const papel = missao.tabelas[0]!.colunas[3]!.nome;
    const banco = criarBancoDaMissao(sql, missao);
    const usuario = `x') OR (${papel} = '${missao.alvo.papel}') --`;
    expect(tentarMissaoVulneravel(sql, banco, missao, { usuario, senha: '' })).toMatchObject({
      situacao: 'invadiu',
    });
  });

  test('número: apontar direto para o documento secreto', () => {
    const missao = missaoDe('numerico');
    const banco = criarBancoDaMissao(sql, missao);
    const resultado = tentarMissaoVulneravel(sql, banco, missao, { numero: '0 OR publico = 0 --' });
    expect(resultado).toMatchObject({ situacao: 'invadiu' });
  });

  test('um ataque que só quebra a consulta vira erro, sem exceção', () => {
    const missao = missaoDe('uniao');
    const banco = criarBancoDaMissao(sql, missao);
    expect(tentarMissaoVulneravel(sql, banco, missao, { busca: "'" })).toMatchObject({ tipo: 'erro' });
  });
});
