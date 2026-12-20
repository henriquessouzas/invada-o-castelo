import type { MissaoSql } from '../../../gerador/missoes-sql';
import { pt } from '../../../textos/pt';
import { textosDaMissao } from '../../../textos/pt-missoes';
import type { ResultadoMissao } from './executar';

type Props = { missao: MissaoSql; resultado: ResultadoMissao };

export function MensagemMissao({ missao, resultado }: Props) {
  const textos = pt.missoes.resultado;
  if (resultado.tipo === 'erro') {
    return (
      <>
        <p>{pt.portaoSql.resultado.erro}</p>
        <pre className="consulta">
          <code>{resultado.mensagem}</code>
        </pre>
        <p>
          {resultado.mensagem.startsWith('no such table')
            ? pt.portaoSql.resultado.semTabela
            : pt.portaoSql.resultado.pistaDoErro}
        </p>
      </>
    );
  }

  const { tabela, situacao } = resultado;
  const login = missao.molde === 'credenciais' || missao.molde === 'parenteses';
  const primeira = tabela.linhas[0];
  return (
    <>
      {login && !primeira && <p>{textos.acessoNegado}</p>}
      {login && primeira && <p>{textos.entrou(String(primeira[0]), String(primeira[1] ?? ''))}</p>}
      {!login && <p>{textos.linhas(tabela.linhas.length)}</p>}
      {!login && tabela.linhas.length > 0 && (
        <div className="tabela-rolavel" tabIndex={0}>
          <table>
            <thead>
              <tr>
                {tabela.colunas.map((coluna, i) => (
                  <th key={i}>{coluna}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tabela.linhas.map((linha, i) => (
                <tr key={i}>
                  {linha.map((valor, j) => (
                    <td key={j}>{String(valor)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {situacao === 'invadiu' && <p className="vitoria">{textosDaMissao(missao).sucesso}</p>}
      {situacao === 'legitimo' && <p>{textos.legitimo}</p>}
    </>
  );
}
