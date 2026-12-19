// CÓDIGO VULNERÁVEL DE PROPÓSITO. Não use em um sistema real.
import type { Database } from 'sql.js';
import type { Pessoa } from '../portoes/sql/banco';

export function montarConsulta(usuario: string, senha: string) {
  // A falha: o texto digitado é colado dentro do comando SQL.
  return (
    'SELECT nome, papel FROM usuarios ' +
    `WHERE nome = '${usuario}' AND senha = '${senha}'`
  );
}

export function entrarVulneravel(
  banco: Database,
  usuario: string,
  senha: string,
): Pessoa | null {
  const [resultado] = banco.exec(montarConsulta(usuario, senha));
  const linha = resultado?.values[0];
  if (!linha) return null;
  return { nome: String(linha[0]), papel: String(linha[1] ?? '') };
}
