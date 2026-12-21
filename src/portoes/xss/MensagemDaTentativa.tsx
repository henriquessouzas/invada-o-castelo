import { pt } from '../../textos/pt';
import type { Situacao } from './useTentativa';

export function MensagemDaTentativa({ situacao }: { situacao: Situacao }) {
  const textos = pt.portaoXss.resultado;
  if (situacao.fase === 'esperando') return <p>{textos.esperando}</p>;
  if (situacao.fase === 'sem-script') return <p>{textos.semScript}</p>;
  if (situacao.fase === 'alerta') return <p className="vitoria">{textos.invadiu(situacao.texto)}</p>;
  return null;
}
