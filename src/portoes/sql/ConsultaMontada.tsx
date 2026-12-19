import { montarConsulta } from '../../vulneravel/login-sql';
import type { Credenciais } from './FormularioLogin';

// Monta a consulta com um marcador no lugar dos valores para descobrir as partes fixas.
// Assim, a tela sempre acompanha a função vulnerável de verdade.
const MARCADOR = '\u0000';
const [antes, meio, depois] = montarConsulta(MARCADOR, MARCADOR).split(MARCADOR);

export function ConsultaMontada({ usuario, senha }: Credenciais) {
  return (
    <pre className="consulta">
      <code>
        {antes}
        <mark>{usuario}</mark>
        {meio}
        <mark>{senha}</mark>
        {depois}
      </code>
    </pre>
  );
}
