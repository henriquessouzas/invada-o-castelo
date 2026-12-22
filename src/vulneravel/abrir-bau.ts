// CÓDIGO VULNERÁVEL DE PROPÓSITO. Não use em um sistema real.
import type { Resposta, Servidor } from '../portoes/acesso/castelo';

export function abrirBauVulneravel(
  servidor: Servidor,
  sessao: string | null,
  id: string,
): Resposta {
  const usuario = sessao && servidor.sessoes.get(sessao);
  if (!usuario) return { status: 401, corpo: { erro: 'Entre na sua conta.' } };

  // A falha: o servidor sabe quem pediu, mas não confere de quem é o baú.
  const bau = servidor.baus.find((bau) => bau.id === Number(id));
  if (!bau) return { status: 404, corpo: { erro: 'Baú não encontrado.' } };

  return { status: 200, corpo: bau };
}
