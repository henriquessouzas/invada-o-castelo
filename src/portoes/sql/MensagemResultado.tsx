import { pt } from '../../textos/pt';
import type { Resultado } from './tentativa';

export function MensagemResultado({ resultado }: { resultado: Resultado }) {
  const textos = pt.portaoSql.resultado;
  switch (resultado.tipo) {
    case 'recusado':
      return <p>{textos.recusado}</p>;
    case 'entrou':
      return <p>{textos.entrou(resultado.pessoa.nome, resultado.pessoa.papel)}</p>;
    case 'rei-com-senha':
      return <p>{textos.reiComSenha}</p>;
    case 'invadiu':
      return <p className="vitoria">{textos.invadiu(resultado.pessoa.nome)}</p>;
    case 'erro':
      return (
        <>
          <p>{textos.erro}</p>
          <pre className="consulta">
            <code>{resultado.mensagem}</code>
          </pre>
          <p>
            {resultado.mensagem.startsWith('no such table') ? textos.semTabela : textos.pistaDoErro}
          </p>
        </>
      );
  }
}
