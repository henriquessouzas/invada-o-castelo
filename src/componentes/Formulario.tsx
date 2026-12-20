import { useId, type ReactNode } from 'react';
import { pt } from '../../textos/pt';
import { desfazerPontuacaoInteligente } from './tentativa';

export type Credenciais = { usuario: string; senha: string };

type Props = {
  valores: Credenciais;
  aoMudar: (valores: Credenciais) => void;
  aoEnviar: () => void;
  textoBotao: string;
  children?: ReactNode;
};

const CAMPOS = ['usuario', 'senha'] as const;

export function FormularioLogin({ valores, aoMudar, aoEnviar, textoBotao, children }: Props) {
  const id = useId();
  return (
    <form
      className="login"
      onSubmit={(evento) => {
        evento.preventDefault();
        aoEnviar();
      }}
    >
      {CAMPOS.map((campo) => (
        <div key={campo} className="campo">
          <label htmlFor={`${id}-${campo}`}>{pt.portaoSql.login[campo]}</label>
          {/* A senha fica visível porque ela também aparece na consulta ao lado. */}
          <input
            id={`${id}-${campo}`}
            type="text"
            value={valores[campo]}
            onChange={(evento) =>
              aoMudar({ ...valores, [campo]: desfazerPontuacaoInteligente(evento.target.value) })
            }
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
        </div>
      ))}
      <div className="acoes">
        <button type="submit" className="botao">
          {textoBotao}
        </button>
        {children}
      </div>
    </form>
  );
}
