import { pt } from '../../textos/pt';
import { SESSAO_DO_VISITANTE } from './castelo';

export function PedidoMontado({ id, comSessao = true }: { id: string; comSessao?: boolean }) {
  return (
    <pre className="consulta">
      <code>
        GET /api/baus/<mark>{id}</mark>
        {'\n'}
        Cookie: {comSessao ? `sessao=${SESSAO_DO_VISITANTE}` : `(${pt.portaoAcesso.semSessao})`}
      </code>
    </pre>
  );
}
