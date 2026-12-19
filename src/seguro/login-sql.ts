import type { Database } from 'sql.js';
import type { Pessoa } from '../portoes/sql/banco';

export const CONSULTA_SEGURA =
  'SELECT nome, papel FROM usuarios ' +
  'WHERE nome = ? AND senha = ?';

export function entrarSeguro(
  banco: Database,
  usuario: string,
  senha: string,
): Pessoa | null {
  // prepare: o comando vai pronto, com "?" em cada espaço.
  const comando = banco.prepare(CONSULTA_SEGURA);
  try {
    // bind: o texto chega separado e nunca vira comando.
    comando.bind([usuario, senha]);
    if (!comando.step()) return null;
    const [nome, papel] = comando.get();
    return { nome: String(nome), papel: String(papel) };
  } finally {
    comando.free();
  }
}
