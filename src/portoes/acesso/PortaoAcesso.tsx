import { useRef, useState } from 'react';
import { BlocoCodigo } from '../../componentes/BlocoCodigo';
import { TopoDoPortao } from '../../componentes/TopoDoPortao';
import codigoSeguro from '../../seguro/abrir-bau.ts?raw';
import { pt } from '../../textos/pt';
import codigoVulneravel from '../../vulneravel/abrir-bau.ts?raw';
import { AtaqueAcesso } from './AtaqueAcesso';
import { PedidoMontado } from './PedidoMontado';
import { ProvaAcesso } from './ProvaAcesso';

export function PortaoAcesso() {
  const textos = pt.portaoAcesso;
  const [ataque, setAtaque] = useState<string | null>(null);
  const explicacao = useRef<HTMLHeadingElement>(null);

  return (
    <>
      <TopoDoPortao id="acesso" invadido={ataque !== null} />

      <main className="largura etapas-portao">
        <section>
          <h2>{textos.missao.titulo}</h2>
          <p>{textos.missao.texto}</p>
          <p>
            <strong>{textos.missao.objetivo}</strong>
          </p>
          <p className="suave">{textos.missao.simulada}</p>
        </section>

        <section>
          <h2>{textos.ataque.titulo}</h2>
          <AtaqueAcesso aoInvadir={setAtaque} aoVerExplicacao={() => explicacao.current?.focus()} />
          {!ataque && <p className="suave">{textos.ataque.aindaFechado}</p>}
        </section>

        {ataque && (
          <>
            <section>
              <h2 ref={explicacao} tabIndex={-1}>
                {textos.explicacao.titulo}
              </h2>
              <p>{textos.explicacao.abertura}</p>
              <PedidoMontado id={ataque} />
              <h3>{textos.explicacao.pecasTitulo}</h3>
              <dl className="pecas">
                {textos.explicacao.pecas.map(({ codigo, efeito }) => (
                  <div key={codigo}>
                    <dt>{codigo}</dt>
                    <dd>{efeito}</dd>
                  </div>
                ))}
              </dl>
              <p>{textos.explicacao.tela}</p>
              <p>{textos.explicacao.nome}</p>
            </section>

            <section>
              <h2>{textos.correcao.titulo}</h2>
              <p>{textos.correcao.texto}</p>
              <div className="duas-colunas">
                <BlocoCodigo titulo={textos.correcao.vulneravel} codigo={codigoVulneravel} tipo="vulneravel" />
                <BlocoCodigo titulo={textos.correcao.seguro} codigo={codigoSeguro} tipo="seguro" />
              </div>
              <p>{textos.correcao.numeros}</p>
              <p className="suave">{textos.correcao.nota}</p>
            </section>

            <section>
              <h2>{textos.prova.titulo}</h2>
              <p>{textos.prova.texto}</p>
              {/* A key recria a prova quando o visitante abre outro baú. */}
              <ProvaAcesso key={ataque} ataque={ataque} />
            </section>
          </>
        )}
      </main>

      <footer className="largura rodape">{pt.avisos[0]!.texto}</footer>
    </>
  );
}
