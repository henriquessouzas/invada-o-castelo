import type { Database, SqlJsStatic, SqlValue } from 'sql.js';
import { cumpreObjetivo, type MissaoSql, type Valores } from '../../../gerador/missoes-sql';
import { prepararConsultaSegura } from '../../../seguro/consulta-por-modelo';
import { montarConsultaVulneravel } from '../../../vulneravel/consulta-por-modelo';

export type Tabela = { colunas: string[]; linhas: SqlValue[][] };

/** normal: nada de especial; legitimo: cumpriria a missão também na versão segura. */
export type Situacao = 'normal' | 'legitimo' | 'invadiu';

export type ResultadoMissao =
  | { tipo: 'erro'; mensagem: string }
  | { tipo: 'tabela'; tabela: Tabela; situacao: Situacao };

export function criarBancoDaMissao(sql: SqlJsStatic, missao: MissaoSql) {
  const banco = new sql.Database();
  for (const { nome, colunas, linhas } of missao.tabelas) {
    // Os nomes de tabelas e colunas vêm das listas do gerador, nunca do visitante.
    banco.run(`CREATE TABLE ${nome} (${colunas.map((c) => `${c.nome} ${c.tipo}`).join(', ')})`);
    const marcas = colunas.map(() => '?').join(', ');
    for (const linha of linhas) banco.run(`INSERT INTO ${nome} VALUES (${marcas})`, linha);
  }
  return banco;
}

function consultarVulneravel(banco: Database, missao: MissaoSql, valores: Valores): Tabela {
  const [resultado] = banco.exec(montarConsultaVulneravel(missao.modelo, valores));
  return resultado ? { colunas: resultado.columns, linhas: resultado.values } : { colunas: [], linhas: [] };
}

function consultarSeguro(banco: Database, missao: MissaoSql, valores: Valores): Tabela {
  const { consulta, parametros } = prepararConsultaSegura(missao.modelo, valores);
  const comando = banco.prepare(consulta);
  try {
    comando.bind(parametros);
    const linhas: SqlValue[][] = [];
    while (comando.step()) linhas.push(comando.get());
    return { colunas: comando.getColumnNames(), linhas };
  } finally {
    comando.free();
  }
}

/** A versão segura sempre usa um banco novo, sem os estragos feitos na vulnerável. */
export function tentarMissaoSegura(sql: SqlJsStatic, missao: MissaoSql, valores: Valores): ResultadoMissao {
  const banco = criarBancoDaMissao(sql, missao);
  try {
    const tabela = consultarSeguro(banco, missao, valores);
    return { tipo: 'tabela', tabela, situacao: cumpreObjetivo(missao, tabela.linhas) ? 'legitimo' : 'normal' };
  } catch (erro) {
    return { tipo: 'erro', mensagem: erro instanceof Error ? erro.message : String(erro) };
  } finally {
    banco.close();
  }
}

/** Há invasão quando o banco vulnerável cumpre a missão e o seguro, com o mesmo texto, não cumpriria. */
export function tentarMissaoVulneravel(
  sql: SqlJsStatic,
  banco: Database,
  missao: MissaoSql,
  valores: Valores,
): ResultadoMissao {
  let tabela: Tabela;
  try {
    tabela = consultarVulneravel(banco, missao, valores);
  } catch (erro) {
    return { tipo: 'erro', mensagem: erro instanceof Error ? erro.message : String(erro) };
  }
  if (!cumpreObjetivo(missao, tabela.linhas)) return { tipo: 'tabela', tabela, situacao: 'normal' };
  const seguro = tentarMissaoSegura(sql, missao, valores);
  const legitimo = seguro.tipo === 'tabela' && seguro.situacao === 'legitimo';
  return { tipo: 'tabela', tabela, situacao: legitimo ? 'legitimo' : 'invadiu' };
}
