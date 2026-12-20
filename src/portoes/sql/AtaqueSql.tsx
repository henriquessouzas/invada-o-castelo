import { useEffect, useRef, useState } from 'react';
import type { Database, SqlJsStatic } from 'sql.js';
import { Dicas } from '../../componentes/Dicas';
import { pt } from '../../textos/pt';
import { criarBanco } from './banco';
import { ConsultaMontada } from './ConsultaMontada';
import { Formulario } from '../../componentes/Formulario';
import { CAMPOS_DE_LOGIN, type Credenciais } from './credenciais';
import { MensagemResultado } from './MensagemResultado';
import { tentarVulneravel, type Resultado } from './tentativa';

type Props = {
  sql: SqlJsStatic;
  aoInvadir: (ataque: Credenciais) => void;
  aoVerExplicacao: () => void;
};

export function AtaqueSql({ sql, aoInvadir, aoVerExplicacao }: Props) {
  const textos = pt.portaoSql;
  // O banco fica em um ref porque muda por dentro, sem o React precisar redesenhar a tela.
  const banco = useRef<Database | null>(null);
  const [valores, setValores] = useState<Credenciais>({ usuario: '', senha: '' });
  const [resultado, setResultado] = useState<Resultado | 'restaurado' | null>(null);

  useEffect(() => {
    banco.current = criarBanco(sql);
    return () => banco.current?.close();
  }, [sql]);

  function atacar() {
    if (!banco.current) return;
    const novo = tentarVulneravel(sql, banco.current, valores.usuario, valores.senha);
    setResultado(novo);
    if (novo.tipo === 'invadiu') aoInvadir(valores);
  }

  function restaurar() {
    banco.current?.close();
    banco.current = criarBanco(sql);
    setResultado('restaurado');
  }

  return (
    <>
      <div className="duas-colunas">
        <Formulario
          campos={CAMPOS_DE_LOGIN}
          valores={valores}
          aoMudar={setValores}
          aoEnviar={atacar}
          textoBotao={textos.login.entrar}
        >
          <button type="button" className="botao botao-discreto" onClick={restaurar}>
            {textos.ataque.restaurar}
          </button>
        </Formulario>
        <div>
          <h3>{textos.ataque.consulta}</h3>
          <ConsultaMontada {...valores} />
          <p className="suave">{textos.ataque.legenda}</p>
        </div>
      </div>

      <div className="resultado" role="status">
        {resultado === 'restaurado' && <p>{textos.ataque.restaurado}</p>}
        {resultado && resultado !== 'restaurado' && <MensagemResultado resultado={resultado} />}
      </div>
      {resultado !== null && resultado !== 'restaurado' && resultado.tipo === 'invadiu' && (
        <button type="button" className="botao" onClick={aoVerExplicacao}>
          {textos.ataque.verExplicacao}
        </button>
      )}

      <Dicas
        lista={textos.dicas.lista}
        textoPedir={textos.dicas.pedir}
        textoNome={textos.dicas.nome}
      />
    </>
  );
}
