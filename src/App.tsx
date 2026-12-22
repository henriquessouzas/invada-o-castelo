import { useEffect } from 'react';
import { Inicio } from './componentes/Inicio';
import { PortaoAcesso } from './portoes/acesso/PortaoAcesso';
import { PaginaMissoes } from './portoes/sql/missoes/PaginaMissoes';
import { PortaoSql } from './portoes/sql/PortaoSql';
import { PortaoXss } from './portoes/xss/PortaoXss';
import { useRota, type Rota } from './rota';
import { pt } from './textos/pt';

const TITULOS: Record<Rota, string> = {
  sql: pt.portoes.sql.titulo,
  'missoes-sql': pt.missoes.titulo,
  xss: pt.portoes.xss.titulo,
  acesso: pt.portoes.acesso.titulo,
};

export function App() {
  const rota = useRota();

  useEffect(() => {
    document.title = rota ? `${TITULOS[rota]} | ${pt.titulo}` : pt.titulo;
  }, [rota]);

  if (rota === 'sql') return <PortaoSql />;
  if (rota === 'missoes-sql') return <PaginaMissoes />;
  if (rota === 'xss') return <PortaoXss />;
  if (rota === 'acesso') return <PortaoAcesso />;
  return <Inicio />;
}
