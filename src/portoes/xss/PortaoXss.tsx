import { useRef, useState } from 'react';
import { BlocoCodigo } from '../../componentes/BlocoCodigo';
import { TopoDoPortao } from '../../componentes/TopoDoPortao';
import codigoSeguro from '../../seguro/mural.js?raw';
import { pt } from '../../textos/pt';
import codigoVulneravel from '../../vulneravel/mural.js?raw';
import { AtaqueXss } from './AtaqueXss';
import { HtmlMontado } from './HtmlMontado';
import type { Recado } from './mensagens';
import { ProvaXss } from './ProvaXss';

export function PortaoXss() {
  const textos = pt.portaoXss;
  const [ataque, setAtaque] = useState<Recado | null>(null);
  const explicacao = useRef<HTMLHeadingElement>(null);

  return (
    <>
      <TopoDoPortao id="xss" invadido={ataque !== null} />

      <main className="largura etapas-portao">
        <section>
          <h2>{textos.missao.titulo}</h2>
          <p>{textos.missao.texto}</p>
          <p>
            <strong>{textos.missao.objetivo}</strong>
          </p>
          <p>{textos.missao.normal}</p>
          <p className="suave">{textos.missao.isolamento}</p>
        </section>

        <section>
          <h2>{textos.ataque.titulo}</h2>
          <AtaqueXss aoInvadir={setAtaque} aoVerExplicacao={() => explicacao.current?.focus()} />
          {!ataque && <p className="suave">{textos.ataque.aindaFechado}</p>}
        </section>

        {ataque && (
          <>
            <section>
              <h2 ref={explicacao} tabIndex={-1}>
                {textos.explicacao.titulo}
              </h2>
              <p>{textos.explicacao.abertura}</p>
              <HtmlMontado {...ataque} />
              <h3>{textos.explicacao.pecasTitulo}</h3>
              <dl className="pecas">
                {textos.explicacao.pecas.map(({ codigo, efeito }) => (
                  <div key={codigo}>
                    <dt>
                      <code>{codigo}</code>
                    </dt>
                    <dd>{efeito}</dd>
                  </div>
                ))}
              </dl>
              <p>{textos.explicacao.risco}</p>
            </section>

            <section>
              <h2>{textos.correcao.titulo}</h2>
              <p>{textos.correcao.texto}</p>
              <div className="duas-colunas">
                <BlocoCodigo titulo={textos.correcao.vulneravel} codigo={codigoVulneravel} tipo="vulneravel" />
                <BlocoCodigo titulo={textos.correcao.seguro} codigo={codigoSeguro} tipo="seguro" />
              </div>
              <p>{textos.correcao.react}</p>
              <p>{textos.correcao.csp}</p>
              <p className="suave">{textos.correcao.nota}</p>
            </section>

            <section>
              <h2>{textos.prova.titulo}</h2>
              <p>{textos.prova.texto}</p>
              {/* A key recria a prova quando o visitante invade com outro recado. */}
              <ProvaXss key={JSON.stringify(ataque)} ataque={ataque} />
            </section>
          </>
        )}
      </main>

      <footer className="largura rodape">{pt.avisos[0]!.texto}</footer>
    </>
  );
}
