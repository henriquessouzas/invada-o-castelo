import { useSyncExternalStore } from 'react';
import type { IdPortao } from './portoes/lista';

export type Rota = 'sql' | 'missoes-sql' | 'xss' | 'acesso';

export const enderecoDoPortao = (id: IdPortao) => `#/portao/${id}`;
export const ENDERECO_DAS_MISSOES = '#/portao/sql/missoes';

const ROTAS: Record<string, Rota> = {
  [enderecoDoPortao('sql')]: 'sql',
  [ENDERECO_DAS_MISSOES]: 'missoes-sql',
  [enderecoDoPortao('xss')]: 'xss',
  [enderecoDoPortao('acesso')]: 'acesso',
};

/** O endereço só escolhe a tela. Nenhum ataque nem código de missão é lido dele. */
export const lerRota = (hash: string): Rota | null => (Object.hasOwn(ROTAS, hash) ? ROTAS[hash]! : null);

function observar(avisar: () => void) {
  window.addEventListener('hashchange', avisar);
  return () => window.removeEventListener('hashchange', avisar);
}

export const useRota = () => lerRota(useSyncExternalStore(observar, () => window.location.hash));
