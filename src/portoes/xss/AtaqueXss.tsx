import { useState } from 'react';
import { Dicas } from '../../componentes/Dicas';
import { Formulario } from '../../componentes/Formulario';
import { pt } from '../../textos/pt';
import { HtmlMontado } from './HtmlMontado';
import type { Recado } from './mensagens';
import { Mural } from './Mural';
import { RECADOS_DA_TAVERNA } from './recados';
import { MensagemDaTentativa } from './MensagemDaTentativa';
import { useTentativa } from './useTentativa';

type Props = {
  aoInvadir: (ataque: Recado) => void;
  aoVerExplicacao: () => void;
};

export const CAMPOS_DO_RECADO = [
  { id: 'autor', rotulo: pt.portaoXss.campos.autor },
  { id: 'texto', rotulo: pt.portaoXss.campos.texto },
];

export function AtaqueXss({ aoInvadir, aoVerExplicacao }: Props) {
  const textos = pt.portaoXss;
  const tentativa = useTentativa();
  const [valores, setValores] = useState<Recado>({ autor: textos.autorPadrao, texto: '' });
  // O recado que está no mural agora. Ele só muda quando o visitante envia.
  const [enviado, setEnviado] = useState<Recado | null>(null);
  const [limpo, setLimpo] = useState(false);

  function enviar() {
    setEnviado(valores);
    setLimpo(false);
    tentativa.enviar();
  }

  function limpar() {
    setEnviado(null);
    setLimpo(true);
    tentativa.enviar();
  }

  return (
    <>
      <div className="duas-colunas">
        <Formulario
          campos={CAMPOS_DO_RECADO}
          valores={valores}
          aoMudar={setValores}
          aoEnviar={enviar}
          textoBotao={textos.ataque.enviar}
        >
          <button type="button" className="botao botao-discreto" onClick={limpar}>
            {textos.ataque.limpar}
          </button>
        </Formulario>
        <div>
          <h3>{textos.ataque.html}</h3>
          <HtmlMontado {...valores} />
          <p className="suave">{textos.ataque.legenda}</p>
        </div>
      </div>

      <Mural
        key={tentativa.rodada}
        versao="vulneravel"
        titulo={textos.ataque.mural}
        recados={enviado ? [...RECADOS_DA_TAVERNA, enviado] : RECADOS_DA_TAVERNA}
        aoMostrar={tentativa.aoMostrar}
        aoAlerta={(texto) => {
          tentativa.aoAlerta(texto);
          if (enviado) aoInvadir(enviado);
        }}
      />

      <div className="resultado" role="status">
        {limpo ? <p>{textos.ataque.limpo}</p> : <MensagemDaTentativa situacao={tentativa.situacao} />}
      </div>
      {tentativa.situacao.fase === 'alerta' && !limpo && (
        <button type="button" className="botao" onClick={aoVerExplicacao}>
          {textos.ataque.verExplicacao}
        </button>
      )}

      <Dicas lista={textos.dicas} textoPedir={pt.portaoSql.dicas.pedir} textoNome={pt.portaoSql.dicas.nome} />
    </>
  );
}
