import { useState } from 'react';

type Props = {
  lista: string[];
  textoPedir: (proxima: number, total: number) => string;
  textoNome: (numero: number) => string;
};

/** Os trechos entre crases ficam nas posições ímpares depois do split. */
const comCodigo = (texto: string) =>
  texto.split('`').map((parte, i) => (i % 2 ? <code key={i}>{parte}</code> : parte));

/** Mostra uma dica por clique, para o visitante pedir só a ajuda de que precisa. */
export function Dicas({ lista, textoPedir, textoNome }: Props) {
  const [abertas, setAbertas] = useState(0);
  return (
    <div className="dicas">
      <ol aria-live="polite">
        {lista.slice(0, abertas).map((dica, indice) => (
          <li key={dica}>
            <strong>{textoNome(indice + 1)}:</strong> {comCodigo(dica)}
          </li>
        ))}
      </ol>
      {abertas < lista.length && (
        <button type="button" className="botao botao-discreto" onClick={() => setAbertas(abertas + 1)}>
          {textoPedir(abertas + 1, lista.length)}
        </button>
      )}
    </div>
  );
}
