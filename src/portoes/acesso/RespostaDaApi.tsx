import { pt } from '../../textos/pt';
import type { Resposta } from './castelo';
import { abriuBauAlheio } from './tentativa';

export function RespostaDaApi({ resposta }: { resposta: Resposta }) {
  const textos = pt.portaoAcesso.resultado;
  return (
    <>
      <p>{textos.resposta(resposta.status)}</p>
      <pre className="consulta">
        <code>{JSON.stringify(resposta.corpo, null, 2)}</code>
      </pre>
      {resposta.status === 401 && <p>{textos.semLogin}</p>}
      {resposta.status === 404 && <p>{textos.naoEncontrado}</p>}
      {resposta.status === 200 &&
        (abriuBauAlheio(resposta) ? (
          <p className="vitoria">{textos.invadiu(resposta.corpo.dono)}</p>
        ) : (
          <p>{textos.seu}</p>
        ))}
    </>
  );
}
