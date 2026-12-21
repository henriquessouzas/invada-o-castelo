import { useState } from 'react';
import { Formulario } from '../../componentes/Formulario';
import { pt } from '../../textos/pt';
import { CAMPOS_DO_RECADO } from './AtaqueXss';
import type { Recado } from './mensagens';
import { MensagemDaTentativa } from './MensagemDaTentativa';
import { Mural } from './Mural';
import { RECADOS_DA_TAVERNA } from './recados';
import { useTentativa } from './useTentativa';

export function ProvaXss({ ataque }: { ataque: Recado }) {
  const textos = pt.portaoXss.prova;
  const tentativa = useTentativa();
  const [valores, setValores] = useState(ataque);
  const [enviado, setEnviado] = useState<Recado | null>(null);
  const mesmoAtaque = enviado?.autor === ataque.autor && enviado?.texto === ataque.texto;
  const concluido = mesmoAtaque && tentativa.situacao.fase === 'sem-script';

  function enviar() {
    setEnviado(valores);
    tentativa.enviar();
  }

  return (
    <>
      <Formulario
        campos={CAMPOS_DO_RECADO}
        valores={valores}
        aoMudar={setValores}
        aoEnviar={enviar}
        textoBotao={textos.repetir}
      />
      <Mural
        key={tentativa.rodada}
        versao="seguro"
        titulo={textos.mural}
        recados={enviado ? [...RECADOS_DA_TAVERNA, enviado] : RECADOS_DA_TAVERNA}
        aoMostrar={tentativa.aoMostrar}
        aoAlerta={tentativa.aoAlerta}
      />
      <div className="resultado" role="status">
        <MensagemDaTentativa situacao={tentativa.situacao} />
        {concluido && <p className="vitoria">{textos.concluido}</p>}
      </div>
    </>
  );
}
