import { useEffect, useRef } from 'react';
import { Castelo } from '../arte/Castelo';
import { portoes } from '../portoes/lista';
import { pt } from '../textos/pt';
import { CartaoPortao } from './CartaoPortao';

const PORTFOLIO = 'https://henriquesouza.vercel.app/#laboratorio';

export function Inicio() {
  const textos = pt;
  const muralha = useRef<HTMLElement>(null);

  // Quem volta de um portão continua a partir da muralha, não do topo da página.
  useEffect(() => {
    if (window.location.hash === '#portoes') muralha.current?.focus();
  }, []);

  return (
    <>
      <a className="pular" href="#portoes">
        {textos.pularParaPortoes}
      </a>

      <header className="ceu">
        <div className="largura ceu-conteudo">
          <div className="abertura">
            <h1>{textos.titulo}</h1>
            <p>{textos.apresentacao}</p>
            <a className="botao" href={PORTFOLIO}>
              {textos.voltarAoPortfolio}
            </a>
          </div>
          <Castelo />
        </div>
      </header>

      <main>
        <section ref={muralha} className="muralha" id="portoes" tabIndex={-1} aria-labelledby="titulo-portoes">
          <div className="largura">
            <h2 id="titulo-portoes">{textos.tituloPortoes}</h2>
            <ul className="portoes">
              {portoes.map((portao, indice) => (
                <CartaoPortao key={portao.id} portao={portao} numero={indice + 1} textos={textos} />
              ))}
            </ul>
          </div>
        </section>

        <section className="largura patio" aria-labelledby="titulo-etapas">
          <h2 id="titulo-etapas">{textos.tituloEtapas}</h2>
          <ol className="etapas">
            {textos.etapas.map(({ nome, descricao }) => (
              <li key={nome}>
                <h3>{nome}</h3>
                <p>{descricao}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="largura patio" aria-labelledby="titulo-avisos">
          <h2 id="titulo-avisos">{textos.tituloAvisos}</h2>
          <dl className="avisos">
            {textos.avisos.map(({ titulo, texto }) => (
              <div key={titulo}>
                <dt>{titulo}</dt>
                <dd>{texto}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="largura rodape">{textos.rodape}</footer>
    </>
  );
}
