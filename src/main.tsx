import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Inicio } from './componentes/Inicio';
import './estilos/base.css';
import './estilos/inicio.css';

createRoot(document.getElementById('raiz')!).render(
  <StrictMode>
    <Inicio />
  </StrictMode>,
);
