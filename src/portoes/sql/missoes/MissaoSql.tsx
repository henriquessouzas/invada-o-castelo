import { useEffect, useRef, useState } from 'react';
import type { Database, SqlJsStatic } from 'sql.js';
import { BlocoCodigo } from '../../../componentes/BlocoCodigo';
import { Dicas } from '../../../componentes/Dicas';
import { Formulario } from '../../../componentes/Formulario';
import type { MissaoSql as Missao, Valores } from '../../../gerador/missoes-sql';
import codigoSeguro from '../../../seguro/consulta-por-modelo.ts?raw';
import { prepararConsultaSegura } from '../../../seguro/consulta-por-modelo';
import { pt } from '../../../textos/pt';
import { textosDaMissao } from '../../../textos/pt-missoes';
import codigoVulneravel from '../../../vulneravel/consulta-por-modelo.ts?raw';
import { ConsultaPorModelo } from './ConsultaPorModelo';
import { criarBancoDaMissao, tentarMissaoSegura, tentarMissaoVulneravel, type ResultadoMissao } from './executar';
import { MensagemMissao } from './MensagemMissao';

type Props = { sql: SqlJsStatic; missao: Missao };

const vazio = (missao: Missao): Valores => Object.fromEntries(missao.campos.map((campo) => [campo, '']));

export function MissaoSql({ sql, missao }: Props) {
  const textos = pt.missoes;
  const daMissao = textosDaMissao(missao);
  const campos = missao.campos.map((id) => ({ id, rotulo: textos.campos[id] }));
  const banco = useRef<Database | null>(null);
  const explicacao = useRef<HTMLHeadingElement>(null);
  const [valores, setValores] = useState(() => vazio(missao));
  const [resultado, setResultado] = useState<ResultadoMissao | 'restaurado' | null>(null);
  const [ataque, setAtaque] = useState<Valores | null>(null);

  useEffect(() => {
    banco.current = criarBancoDaMissao(sql, missao);
    return () => banco.current?.close();
  }, [sql, missao]);

  function atacar() {
    if (!banco.current) return;
    const novo = tentarMissaoVulneravel(sql, banco.current, missao, valores);
    setResultado(novo);
    if (novo.tipo === 'tabela' && novo.situacao === 'invadiu') setAtaque(valores);
  }

  function restaurar() {
    banco.current?.close();
    banco.current = criarBancoDaMissao(sql, missao);
    setResultado('restaurado');
  }

  return (
    <>
      <section>
        <h2>{pt.portaoSql.missao.titulo}</h2>
        <p className="portao-numero">{daMissao.conceito}</p>
        <p>{daMissao.contexto}</p>
        <p>
          <strong>{daMissao.objetivo}</strong>
        </p>
        <p>{daMissao.exemplo}</p>
      </section>

      <section>
        <h2>{pt.portaoSql.ataque.titulo}</h2>
        <div className="duas-colunas">
          <Formulario
            campos={campos}
            valores={valores}
            aoMudar={setValores}
            aoEnviar={atacar}
            textoBotao={textos.enviar}
          >
            <button type="button" className="botao botao-discreto" onClick={restaurar}>
              {pt.portaoSql.ataque.restaurar}
            </button>
          </Formulario>
          <div>
            <h3>{pt.portaoSql.ataque.consulta}</h3>
            <ConsultaPorModelo modelo={missao.modelo} valores={valores} />
            <p className="suave">{pt.portaoSql.ataque.legenda}</p>
          </div>
        </div>
        <div className="resultado" role="status">
          {resultado === 'restaurado' && <p>{pt.portaoSql.ataque.restaurado}</p>}
          {resultado && resultado !== 'restaurado' && <MensagemMissao missao={missao} resultado={resultado} />}
        </div>
        {ataque && (
          <button type="button" className="botao" onClick={() => explicacao.current?.focus()}>
            {pt.portaoSql.ataque.verExplicacao}
          </button>
        )}
        <Dicas lista={daMissao.dicas} textoPedir={pt.portaoSql.dicas.pedir} textoNome={pt.portaoSql.dicas.nome} />
        {!ataque && <p className="suave">{pt.portaoSql.ataque.aindaFechado}</p>}
      </section>

      {ataque && (
        <>
          <section>
            <h2 ref={explicacao} tabIndex={-1}>
              {pt.portaoSql.explicacao.titulo}
            </h2>
            <p>{textos.explicacao.abertura}</p>
            <ConsultaPorModelo modelo={missao.modelo} valores={ataque} />
            <p>{daMissao.explicacao}</p>
          </section>

          <section>
            <h2>{pt.portaoSql.correcao.titulo}</h2>
            <p>{textos.correcao.texto}</p>
            <div className="duas-colunas">
              <div>
                <h3>{textos.correcao.modelo}</h3>
                <pre className="consulta">
                  <code>{missao.modelo}</code>
                </pre>
              </div>
              <div>
                <h3>{textos.correcao.consultaSegura}</h3>
                <pre className="consulta">
                  <code>{prepararConsultaSegura(missao.modelo, {}).consulta}</code>
                </pre>
              </div>
            </div>
            <div className="duas-colunas">
              <BlocoCodigo titulo={textos.correcao.vulneravel} codigo={codigoVulneravel} tipo="vulneravel" />
              <BlocoCodigo titulo={textos.correcao.seguro} codigo={codigoSeguro} tipo="seguro" />
            </div>
            <p className="suave">{pt.portaoSql.correcao.nota}</p>
          </section>

          <section>
            <h2>{pt.portaoSql.prova.titulo}</h2>
            <p>{pt.portaoSql.prova.texto}</p>
            <ProvaMissao key={JSON.stringify(ataque)} sql={sql} missao={missao} ataque={ataque} campos={campos} />
          </section>
        </>
      )}
    </>
  );
}

type PropsProva = Props & { ataque: Valores; campos: { id: string; rotulo: string }[] };

function ProvaMissao({ sql, missao, ataque, campos }: PropsProva) {
  const [valores, setValores] = useState(ataque);
  const [resultado, setResultado] = useState<ResultadoMissao | null>(null);
  const [concluido, setConcluido] = useState(false);
  const { consulta, parametros } = prepararConsultaSegura(missao.modelo, valores);

  function repetir() {
    const novo = tentarMissaoSegura(sql, missao, valores);
    setResultado(novo);
    const mesmoAtaque = missao.campos.every((campo) => valores[campo] === ataque[campo]);
    if (mesmoAtaque && !(novo.tipo === 'tabela' && novo.situacao === 'legitimo')) setConcluido(true);
  }

  return (
    <>
      <div className="duas-colunas">
        <Formulario
          campos={campos}
          valores={valores}
          aoMudar={setValores}
          aoEnviar={repetir}
          textoBotao={pt.portaoSql.prova.repetir}
        />
        <div>
          <h3>{pt.portaoSql.prova.consulta}</h3>
          <pre className="consulta">
            <code>{consulta}</code>
          </pre>
          <h3>{pt.portaoSql.prova.valores}</h3>
          <pre className="consulta">
            <code>
              {parametros.map((valor, i) => (
                <span key={i}>
                  {i > 0 && '\n'}
                  {i + 1}: <mark>{valor}</mark>
                </span>
              ))}
            </code>
          </pre>
        </div>
      </div>
      <div className="resultado" role="status">
        {resultado && <MensagemMissao missao={missao} resultado={resultado} />}
        {concluido && <p className="vitoria">{pt.missoes.prova.concluido}</p>}
      </div>
    </>
  );
}
