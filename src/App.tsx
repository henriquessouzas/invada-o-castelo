import { useEffect } from 'react';
import { Inicio } from './componentes/Inicio';
import { PortaoSql } from './portoes/sql/PortaoSql';
import { useRota } from './rota';
import { pt } from './textos/pt';

export function App() {
  const rota = useRota();

  useEffect(() => {
    document.title = rota ? `${pt.portoes[rota].titulo} | ${pt.titulo}` : pt.titulo;
  }, [rota]);

  return rota === 'sql' ? <PortaoSql /> : <Inicio />;
}
