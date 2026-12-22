import { useEffect, useRef } from 'react';
import { Sprite } from '../arte/Sprite';
import { portoes, type IdPortao } from '../portoes/lista';
import { pt } from '../textos/pt';

/** Topo comum dos portões. Ao abrir a tela, leva o foco para o título. */
export function TopoDoPortao({ id, invadido }: { id: IdPortao; invadido: boolean }) {
  const titulo = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    titulo.current?.focus({ preventScroll: true });
  }, []);

  return (
    <header className="muralha portao-topo">
      <div className="largura">
        <a className="botao botao-discreto" href="#portoes">
          {pt.voltarAosPortoes}
        </a>
        <div className="portao-titulo">
          <Sprite nome={invadido ? 'portaoAberto' : 'portao'} />
          <div className="placa">
            <p className="portao-numero">{pt.numeroPortao(portoes.findIndex((portao) => portao.id === id) + 1)}</p>
            <h1 ref={titulo} tabIndex={-1}>
              {pt.portoes[id].titulo}
            </h1>
            <p>{pt.portoes[id].missao}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
