import { useEffect, useRef, useState } from 'react';

/** Depois que o mural mostra os recados, espera um pouco por eventos como o onerror de uma imagem. */
const ESPERA_POR_SCRIPT = 800;

export type Situacao =
  | { fase: 'parado' }
  | { fase: 'esperando' }
  | { fase: 'sem-script' }
  | { fase: 'alerta'; texto: string };

/**
 * Cada envio ganha uma rodada nova, que recria o iframe do mural.
 * Assim, um alert só pode ter vindo do recado que acabou de ser enviado.
 */
export function useTentativa() {
  const [rodada, setRodada] = useState(0);
  const [situacao, setSituacao] = useState<Situacao>({ fase: 'parado' });
  const espera = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(espera.current), []);

  return {
    rodada,
    situacao,
    enviar() {
      window.clearTimeout(espera.current);
      setRodada((atual) => atual + 1);
      setSituacao({ fase: 'esperando' });
    },
    aoMostrar() {
      window.clearTimeout(espera.current);
      espera.current = window.setTimeout(
        () => setSituacao((atual) => (atual.fase === 'esperando' ? { fase: 'sem-script' } : atual)),
        ESPERA_POR_SCRIPT,
      );
    },
    aoAlerta(texto: string) {
      window.clearTimeout(espera.current);
      setSituacao({ fase: 'alerta', texto });
    },
  };
}
