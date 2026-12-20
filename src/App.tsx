import { useEffect } from 'react';
import { Inicio } from './componentes/Inicio';
import { PaginaMissoes } from './portoes/sql/missoes/PaginaMissoes';
import { PortaoSql } from './portoes/sql/PortaoSql';
import { useRota, type Rota } from './rota';
import { pt } from './textos/pt';

const TITULOS: Record<Rota, string> = {
  sql: pt.portoes.sql.titulo,
  'missoes-sql': pt.missoes.titulo,
};

export function App() {
  const rota = useRota();

  useEffect(() => {
    document.title = rota ? `${TITULOS[rota]} | ${pt.titulo}` : pt.titulo;
  }, [rota]);

  if (rota === 'sql') return <PortaoSql />;
  if (rota === 'missoes-sql') return <PaginaMissoes />;
  return <Inicio />;
}
