import { useState } from 'react';
import { Dicas } from '../../componentes/Dicas';
import { Formulario } from '../../componentes/Formulario';
import { pt } from '../../textos/pt';
import { abrirBauVulneravel } from '../../vulneravel/abrir-bau';
import { SERVIDOR, SESSAO_DO_VISITANTE, VISITANTE, type Resposta } from './castelo';
import { PedidoMontado } from './PedidoMontado';
import { RespostaDaApi } from './RespostaDaApi';
import { abriuBauAlheio } from './tentativa';

export const CAMPOS_DO_PEDIDO = [{ id: 'id', rotulo: pt.portaoAcesso.campos.id }];
const SEUS_BAUS = SERVIDOR.baus.filter((bau) => bau.dono === VISITANTE);

type Props = { aoInvadir: (id: string) => void; aoVerExplicacao: () => void };

export function AtaqueAcesso({ aoInvadir, aoVerExplicacao }: Props) {
  const textos = pt.portaoAcesso;
  const [valores, setValores] = useState({ id: String(SEUS_BAUS[0]!.id) });
  const [comSessao, setComSessao] = useState(true);
  const [resposta, setResposta] = useState<Resposta | null>(null);

  function pedir(id: string) {
    const nova = abrirBauVulneravel(SERVIDOR, comSessao ? SESSAO_DO_VISITANTE : null, id);
    setValores({ id });
    setResposta(nova);
    if (abriuBauAlheio(nova)) aoInvadir(id);
  }

  return (
    <>
      <h3>{textos.seusBaus}</h3>
      <div className="acoes">
        {SEUS_BAUS.map((bau) => (
          <button key={bau.id} type="button" className="botao botao-discreto" onClick={() => pedir(String(bau.id))}>
            {bau.id}: {bau.nome}
          </button>
        ))}
      </div>

      <div className="duas-colunas">
        <Formulario
          campos={CAMPOS_DO_PEDIDO}
          valores={valores}
          aoMudar={setValores}
          aoEnviar={() => pedir(valores.id)}
          textoBotao={textos.ataque.enviar}
        >
          <button type="button" className="botao botao-discreto" onClick={() => setComSessao(!comSessao)}>
            {comSessao ? textos.sair : textos.entrar}
          </button>
        </Formulario>
        <div>
          <h3>{textos.pedido}</h3>
          <PedidoMontado id={valores.id} comSessao={comSessao} />
          <p className="suave">{textos.legenda}</p>
        </div>
      </div>

      <div className="resultado" role="status">
        {resposta && <RespostaDaApi resposta={resposta} />}
      </div>
      {resposta && abriuBauAlheio(resposta) && (
        <button type="button" className="botao" onClick={aoVerExplicacao}>
          {textos.ataque.verExplicacao}
        </button>
      )}

      <Dicas lista={textos.dicas} textoPedir={pt.portaoSql.dicas.pedir} textoNome={pt.portaoSql.dicas.nome} />
    </>
  );
}
