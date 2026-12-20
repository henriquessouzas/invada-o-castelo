import { useState } from 'react';
import type { SqlJsStatic } from 'sql.js';
import { CONSULTA_SEGURA } from '../../seguro/login-sql';
import { ENDERECO_DAS_MISSOES } from '../../rota';
import { pt } from '../../textos/pt';
import { Formulario } from '../../componentes/Formulario';
import { CAMPOS_DE_LOGIN, type Credenciais } from './credenciais';
import { MensagemResultado } from './MensagemResultado';
import { tentarSeguro, type Resultado } from './tentativa';

type Props = { sql: SqlJsStatic; ataque: Credenciais };

export function ProvaSql({ sql, ataque }: Props) {
  const textos = pt.portaoSql.prova;
  const [valores, setValores] = useState(ataque);
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [concluido, setConcluido] = useState(false);

  function repetir() {
    const novo = tentarSeguro(sql, valores.usuario, valores.senha);
    setResultado(novo);
    const mesmoAtaque = valores.usuario === ataque.usuario && valores.senha === ataque.senha;
    if (mesmoAtaque && novo.tipo !== 'rei-com-senha') setConcluido(true);
  }

  return (
    <>
      <div className="duas-colunas">
        <Formulario
          campos={CAMPOS_DE_LOGIN}
          valores={valores}
          aoMudar={setValores}
          aoEnviar={repetir}
          textoBotao={textos.repetir}
        />
        <div>
          <h3>{textos.consulta}</h3>
          <pre className="consulta">
            <code>{CONSULTA_SEGURA}</code>
          </pre>
          <h3>{textos.valores}</h3>
          <pre className="consulta">
            <code>
              1: <mark>{valores.usuario}</mark>
              {'\n'}2: <mark>{valores.senha}</mark>
            </code>
          </pre>
        </div>
      </div>
      <div className="resultado" role="status">
        {resultado && <MensagemResultado resultado={resultado} />}
        {concluido && <p className="vitoria">{textos.concluido}</p>}
      </div>
      {concluido && (
        <a className="botao" href={ENDERECO_DAS_MISSOES}>
          {pt.missoes.treinar}
        </a>
      )}
    </>
  );
}
