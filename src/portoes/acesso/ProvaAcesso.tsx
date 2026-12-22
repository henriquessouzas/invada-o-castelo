import { useState } from 'react';
import { Formulario } from '../../componentes/Formulario';
import { abrirBauSeguro } from '../../seguro/abrir-bau';
import { pt } from '../../textos/pt';
import { CAMPOS_DO_PEDIDO } from './AtaqueAcesso';
import { SERVIDOR, SESSAO_DO_VISITANTE, type Resposta } from './castelo';
import { PedidoMontado } from './PedidoMontado';
import { RespostaDaApi } from './RespostaDaApi';
import { abriuBauAlheio } from './tentativa';

export function ProvaAcesso({ ataque }: { ataque: string }) {
  const textos = pt.portaoAcesso;
  const [valores, setValores] = useState({ id: ataque });
  const [resposta, setResposta] = useState<Resposta | null>(null);
  const [concluido, setConcluido] = useState(false);

  function repetir() {
    const nova = abrirBauSeguro(SERVIDOR, SESSAO_DO_VISITANTE, valores.id);
    setResposta(nova);
    setConcluido(valores.id === ataque && !abriuBauAlheio(nova));
  }

  return (
    <>
      <div className="duas-colunas">
        <Formulario
          campos={CAMPOS_DO_PEDIDO}
          valores={valores}
          aoMudar={setValores}
          aoEnviar={repetir}
          textoBotao={textos.prova.repetir}
        />
        <div>
          <h3>{textos.pedido}</h3>
          <PedidoMontado id={valores.id} />
        </div>
      </div>
      <div className="resultado" role="status">
        {resposta && <RespostaDaApi resposta={resposta} />}
        {concluido && <p className="vitoria">{textos.prova.concluido}</p>}
      </div>
    </>
  );
}
