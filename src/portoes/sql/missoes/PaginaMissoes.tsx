import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { SqlJsStatic } from 'sql.js';
import { formatarCodigo, lerCodigo, sortearSemente } from '../../../gerador/codigo';
import { gerarMissaoSql } from '../../../gerador/missoes-sql';
import { pt } from '../../../textos/pt';
import { carregarSql } from '../carregarSql';
import { MissaoSql } from './MissaoSql';

export function PaginaMissoes() {
  const textos = pt.missoes;
  const id = useId();
  const titulo = useRef<HTMLHeadingElement>(null);
  const [sql, setSql] = useState<SqlJsStatic | 'falhou' | null>(null);
  const [semente, setSemente] = useState(sortearSemente);
  const [codigoDigitado, setCodigoDigitado] = useState('');
  const [codigoInvalido, setCodigoInvalido] = useState(false);
  const missao = useMemo(() => gerarMissaoSql(semente), [semente]);

  useEffect(() => {
    window.scrollTo(0, 0);
    titulo.current?.focus({ preventScroll: true });
    carregarSql().then(
      (modulo) => setSql(() => modulo),
      () => setSql('falhou'),
    );
  }, []);

  function abrirCodigo() {
    const lida = lerCodigo(codigoDigitado);
    setCodigoInvalido(lida === null);
    if (lida !== null) setSemente(lida);
  }

  return (
    <>
      <header className="muralha portao-topo">
        <div className="largura">
          <a className="botao botao-discreto" href="#portoes">
            {pt.voltarAosPortoes}
          </a>
          <div className="portao-titulo">
            <div className="placa">
              <p className="portao-numero">{pt.portoes.sql.titulo}</p>
              <h1 ref={titulo} tabIndex={-1}>
                {textos.titulo}
              </h1>
              <p>{textos.apresentacao}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="largura etapas-portao">
        <section className="sorteio" aria-label={textos.codigoRotulo}>
          <p className="codigo-missao" aria-live="polite">
            {textos.codigoAtual(formatarCodigo(semente))}
          </p>
          <div className="acoes">
            <button type="button" className="botao" onClick={() => setSemente(sortearSemente())}>
              {textos.sortear}
            </button>
          </div>
          <form
            className="abrir-codigo"
            onSubmit={(evento) => {
              evento.preventDefault();
              abrirCodigo();
            }}
          >
            <div className="campo">
              <label htmlFor={`${id}-codigo`}>{textos.codigoRotulo}</label>
              <input
                id={`${id}-codigo`}
                value={codigoDigitado}
                onChange={(evento) => setCodigoDigitado(evento.target.value)}
                aria-invalid={codigoInvalido}
                aria-describedby={codigoInvalido ? `${id}-erro` : undefined}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                maxLength={12}
              />
            </div>
            <button type="submit" className="botao botao-discreto">
              {textos.abrir}
            </button>
            {codigoInvalido && (
              <p id={`${id}-erro`} className="erro-codigo">
                {textos.codigoInvalido}
              </p>
            )}
          </form>
        </section>

        {sql === null && <p role="status">{pt.portaoSql.carregando}</p>}
        {sql === 'falhou' && <p role="alert">{pt.portaoSql.falhaAoCarregar}</p>}
        {/* A key recria toda a missão, com banco e dicas novos, quando o código muda. */}
        {sql !== null && sql !== 'falhou' && <MissaoSql key={semente} sql={sql} missao={missao} />}
      </main>

      <footer className="largura rodape">{pt.avisos[0]!.texto}</footer>
    </>
  );
}
