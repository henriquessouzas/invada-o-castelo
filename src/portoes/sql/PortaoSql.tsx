import { useEffect, useRef, useState } from 'react';
import type { SqlJsStatic } from 'sql.js';
import { Sprite } from '../../arte/Sprite';
import { BlocoCodigo } from '../../componentes/BlocoCodigo';
import codigoSeguro from '../../seguro/login-sql.ts?raw';
import { pt } from '../../textos/pt';
import codigoVulneravel from '../../vulneravel/login-sql.ts?raw';
import { AtaqueSql } from './AtaqueSql';
import { CONTA_DO_VISITANTE } from './banco';
import { carregarSql } from './carregarSql';
import { ConsultaMontada } from './ConsultaMontada';
import type { Credenciais } from './FormularioLogin';
import { ProvaSql } from './ProvaSql';

export function PortaoSql() {
  const textos = pt.portaoSql;
  const [sql, setSql] = useState<SqlJsStatic | 'falhou' | null>(null);
  const [ataque, setAtaque] = useState<Credenciais | null>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const explicacao = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    titulo.current?.focus({ preventScroll: true });
    // A função evita que o React trate o módulo do SQLite como um atualizador de estado.
    carregarSql().then(
      (modulo) => setSql(() => modulo),
      () => setSql('falhou'),
    );
  }, []);

  return (
    <>
      <header className="muralha portao-topo">
        <div className="largura">
          <a className="botao botao-discreto" href="#portoes">
            {pt.voltarAosPortoes}
          </a>
          <div className="portao-titulo">
            <Sprite nome={ataque ? 'portaoAberto' : 'portao'} />
            <div className="placa">
              <p className="portao-numero">{pt.numeroPortao(1)}</p>
              <h1 ref={titulo} tabIndex={-1}>
                {pt.portoes.sql.titulo}
              </h1>
              <p>{pt.portoes.sql.missao}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="largura etapas-portao">
        <section>
          <h2>{textos.missao.titulo}</h2>
          <p>{textos.missao.texto}</p>
          <p>
            <strong>{textos.missao.objetivo}</strong>
          </p>
          <p>
            {textos.missao.conta} {textos.login.usuario.toLowerCase()}{' '}
            <code>{CONTA_DO_VISITANTE.usuario}</code>, {textos.login.senha.toLowerCase()}{' '}
            <code>{CONTA_DO_VISITANTE.senha}</code>.
          </p>
        </section>

        <section>
          <h2>{textos.ataque.titulo}</h2>
          {sql === null && <p role="status">{textos.carregando}</p>}
          {sql === 'falhou' && <p role="alert">{textos.falhaAoCarregar}</p>}
          {sql !== null && sql !== 'falhou' && (
            <AtaqueSql
              sql={sql}
              aoInvadir={setAtaque}
              aoVerExplicacao={() => explicacao.current?.focus()}
            />
          )}
          {!ataque && <p className="suave">{textos.ataque.aindaFechado}</p>}
        </section>

        {ataque && sql !== null && sql !== 'falhou' && (
          <>
            <section>
              <h2 ref={explicacao} tabIndex={-1}>
                {textos.explicacao.titulo}
              </h2>
              <p>{textos.explicacao.abertura}</p>
              <ConsultaMontada {...ataque} />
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
            </section>

            <section>
              <h2>{textos.correcao.titulo}</h2>
              <p>{textos.correcao.texto}</p>
              <div className="duas-colunas">
                <BlocoCodigo titulo={textos.correcao.vulneravel} codigo={codigoVulneravel} tipo="vulneravel" />
                <BlocoCodigo titulo={textos.correcao.seguro} codigo={codigoSeguro} tipo="seguro" />
              </div>
              <p className="suave">{textos.correcao.nota}</p>
            </section>

            <section>
              <h2>{textos.prova.titulo}</h2>
              <p>{textos.prova.texto}</p>
              {/* A key recria a prova quando o visitante invade com outro ataque. */}
              <ProvaSql key={JSON.stringify(ataque)} sql={sql} ataque={ataque} />
            </section>
          </>
        )}
      </main>

      <footer className="largura rodape">{pt.avisos[0]!.texto}</footer>
    </>
  );
}
