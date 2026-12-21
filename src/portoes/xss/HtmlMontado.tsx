import { montarRecado } from '../../vulneravel/mural.js';
import type { Recado } from './mensagens';

// Monta o recado com um marcador no lugar dos valores para descobrir as partes fixas.
// Assim, a tela sempre acompanha a função vulnerável de verdade.
const MARCADOR = '\u0000';
const [antes, meio, depois] = montarRecado({ autor: MARCADOR, texto: MARCADOR }).split(MARCADOR);

export function HtmlMontado({ autor, texto }: Recado) {
  return (
    <pre className="consulta">
      <code>
        {antes}
        <mark>{autor}</mark>
        {meio}
        <mark>{texto}</mark>
        {depois}
      </code>
    </pre>
  );
}
