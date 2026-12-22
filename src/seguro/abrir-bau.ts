import type { Resposta, Servidor } from '../portoes/acesso/castelo';

export function abrirBauSeguro(
  servidor: Servidor,
  sessao: string | null,
  id: string,
): Resposta {
  const usuario = sessao && servidor.sessoes.get(sessao);
  if (!usuario) return { status: 401, corpo: { erro: 'Entre na sua conta.' } };

  const bau = servidor.baus.find((bau) => bau.id === Number(id));
  // A correção: o dono do baú precisa ser quem está na sessão.
  // A resposta é a mesma de um baú que não existe, para não revelar nada.
  if (!bau || bau.dono !== usuario) {
    return { status: 404, corpo: { erro: 'Baú não encontrado.' } };
  }

  return { status: 200, corpo: bau };
}
