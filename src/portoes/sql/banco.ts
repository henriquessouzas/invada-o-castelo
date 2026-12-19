import type { SqlJsStatic } from 'sql.js';

export type Pessoa = { nome: string; papel: string };

// Dados fictícios. As senhas estão em texto puro para este portão tratar de um
// problema só: guardar senhas do jeito certo é o assunto do portão 4.
const USUARIOS = [
  ['rei', 'coroa-de-ferro-1187', 'rei'],
  ['capitao', 'escudo-partido-42', 'guarda'],
  ['cozinheira', 'sopa-de-abobora-7', 'servo'],
  ['visitante', 'pao-com-queijo', 'visitante'],
];

/** Conta entregue ao visitante, para ele ver um login normal funcionando. */
export const CONTA_DO_VISITANTE = { usuario: 'visitante', senha: 'pao-com-queijo' };

/** Cria um banco novo na memória do navegador, com a tabela original. */
export function criarBanco(sql: SqlJsStatic) {
  const banco = new sql.Database();
  banco.run('CREATE TABLE usuarios (id INTEGER PRIMARY KEY, nome TEXT, senha TEXT, papel TEXT)');
  for (const usuario of USUARIOS) {
    banco.run('INSERT INTO usuarios (nome, senha, papel) VALUES (?, ?, ?)', usuario);
  }
  return banco;
}
