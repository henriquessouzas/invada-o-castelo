// Conversa entre a página do castelo e o iframe do mural.

export const VERSOES_DO_MURAL = ['vulneravel', 'seguro'] as const;
export type VersaoDoMural = (typeof VERSOES_DO_MURAL)[number];

export type Recado = { autor: string; texto: string };

export type MensagemDoMural =
  | { tipo: 'pronto' }
  | { tipo: 'mostrado' }
  | { tipo: 'altura'; altura: number }
  | { tipo: 'alerta'; texto: string };

/**
 * Só aceita mensagens que vieram do iframe deste mural.
 * A origem não serve para conferir: todo iframe sem origem própria aparece como "null".
 * Por isso a conferência usa event.source, a janela que mandou a mensagem.
 */
export function lerMensagemDoMural(
  evento: Pick<MessageEvent, 'source' | 'data'>,
  janelaDoMural: Window | null | undefined,
): MensagemDoMural | null {
  if (!janelaDoMural || evento.source !== janelaDoMural) return null;
  const dados: unknown = evento.data;
  if (typeof dados !== 'object' || dados === null || !('tipo' in dados)) return null;
  if (dados.tipo === 'pronto') return { tipo: 'pronto' };
  if (dados.tipo === 'mostrado') return { tipo: 'mostrado' };
  if (dados.tipo === 'altura' && 'altura' in dados && typeof dados.altura === 'number') {
    return { tipo: 'altura', altura: dados.altura };
  }
  if (dados.tipo === 'alerta' && 'texto' in dados) {
    return { tipo: 'alerta', texto: String(dados.texto).slice(0, 200) };
  }
  return null;
}
