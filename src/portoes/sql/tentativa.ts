import type { Database, SqlJsStatic } from 'sql.js';
import { entrarSeguro } from '../../seguro/login-sql';
import { entrarVulneravel } from '../../vulneravel/login-sql';
import { criarBanco, type Pessoa } from './banco';

export type Resultado =
  | { tipo: 'recusado' }
  | { tipo: 'erro'; mensagem: string }
  | { tipo: 'entrou'; pessoa: Pessoa }
  | { tipo: 'rei-com-senha'; pessoa: Pessoa }
  | { tipo: 'invadiu'; pessoa: Pessoa };

const ehRei = (pessoa: Pessoa | null) => pessoa?.papel === 'rei';

/** A versão segura sempre usa um banco novo, sem os estragos feitos na vulnerável. */
export function tentarSeguro(sql: SqlJsStatic, usuario: string, senha: string): Resultado {
  const banco = criarBanco(sql);
  try {
    const pessoa = entrarSeguro(banco, usuario, senha);
    if (!pessoa) return { tipo: 'recusado' };
    return { tipo: ehRei(pessoa) ? 'rei-com-senha' : 'entrou', pessoa };
  } finally {
    banco.close();
  }
}

/**
 * O ataque é reconhecido pelo resultado, sem olhar o texto digitado:
 * o banco vulnerável deu acesso de rei, e o login seguro não daria.
 */
export function tentarVulneravel(
  sql: SqlJsStatic,
  banco: Database,
  usuario: string,
  senha: string,
): Resultado {
  let pessoa: Pessoa | null;
  try {
    pessoa = entrarVulneravel(banco, usuario, senha);
  } catch (erro) {
    return { tipo: 'erro', mensagem: erro instanceof Error ? erro.message : String(erro) };
  }
  if (!pessoa) return { tipo: 'recusado' };
  if (!ehRei(pessoa)) return { tipo: 'entrou', pessoa };
  const loginLegitimo = tentarSeguro(sql, usuario, senha).tipo === 'rei-com-senha';
  return { tipo: loginLegitimo ? 'rei-com-senha' : 'invadiu', pessoa };
}

/** Alguns celulares trocam ' e -- por aspas curvas e travessão, que não funcionam em SQL. */
export const desfazerPontuacaoInteligente = (texto: string) =>
  texto.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '--');
