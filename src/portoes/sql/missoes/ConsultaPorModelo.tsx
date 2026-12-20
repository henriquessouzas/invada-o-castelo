import type { Valores } from '../../../gerador/missoes-sql';

/**
 * Mostra a consulta como a versão vulnerável vai montá-la.
 * No split, as posições ímpares são os nomes dos campos.
 */
export function ConsultaPorModelo({ modelo, valores }: { modelo: string; valores: Valores }) {
  return (
    <pre className="consulta">
      <code>
        {modelo.split(/\{(\w+)\}/).map((parte, i) =>
          i % 2 ? <mark key={i}>{valores[parte] ?? ''}</mark> : parte,
        )}
      </code>
    </pre>
  );
}
