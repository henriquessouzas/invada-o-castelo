import { useSyncExternalStore } from 'react';
import { portoes, type IdPortao } from './portoes/lista';

export const enderecoDoPortao = (id: IdPortao) => `#/portao/${id}`;

/** O endereço só serve para escolher um portão aberto. Nenhum ataque é lido dele. */
export function lerRota(hash: string): IdPortao | null {
  const portao = portoes.find(
    ({ id, estado }) => estado === 'aberto' && hash === enderecoDoPortao(id),
  );
  return portao?.id ?? null;
}

function observar(avisar: () => void) {
  window.addEventListener('hashchange', avisar);
  return () => window.removeEventListener('hashchange', avisar);
}

export const useRota = () => lerRota(useSyncExternalStore(observar, () => window.location.hash));
