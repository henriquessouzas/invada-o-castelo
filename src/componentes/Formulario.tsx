import { useId, type ReactNode } from 'react';
import { desfazerPontuacaoInteligente } from '../portoes/sql/tentativa';

export type Campo = { id: string; rotulo: string };

type Props<T extends Record<string, string>> = {
  campos: Campo[];
  valores: T;
  aoMudar: (valores: T) => void;
  aoEnviar: () => void;
  textoBotao: string;
  children?: ReactNode;
};

/** Formulário dos ataques. Os campos são texto simples, sem correção automática. */
export function Formulario<T extends Record<string, string>>({
  campos,
  valores,
  aoMudar,
  aoEnviar,
  textoBotao,
  children,
}: Props<T>) {
  const id = useId();
  return (
    <form
      className="login"
      onSubmit={(evento) => {
        evento.preventDefault();
        aoEnviar();
      }}
    >
      {campos.map((campo) => (
        <div key={campo.id} className="campo">
          <label htmlFor={`${id}-${campo.id}`}>{campo.rotulo}</label>
          {/* Até a senha fica visível, porque ela também aparece na consulta ao lado. */}
          <input
            id={`${id}-${campo.id}`}
            type="text"
            value={valores[campo.id] ?? ''}
            onChange={(evento) =>
              aoMudar({ ...valores, [campo.id]: desfazerPontuacaoInteligente(evento.target.value) })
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
