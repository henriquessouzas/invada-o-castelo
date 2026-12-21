/// <reference types="node" />
// Monta as duas páginas do mural, usadas pelo Vite no `npm run dev` e no build.
// Cada página junta o modelo HTML, uma versão de mostrarRecados e a moldura que conversa com o castelo.
import { readFileSync } from 'node:fs';
import type { VersaoDoMural } from './mensagens.ts';

const ler = (caminho: string) => readFileSync(new URL(`../../${caminho}`, import.meta.url), 'utf8');

export function montarPaginaDoMural(versao: VersaoDoMural) {
  // O script vai inteiro dentro da página: um iframe sem origem própria não consegue
  // baixar módulos do site. Por isso o `export` sai, e tudo vira um script comum.
  const codigo = [ler(`${versao}/mural.js`), ler('portoes/xss/moldura.js'), 'iniciarMural(window, mostrarRecados);']
    .join('\n')
    .replace(/^export /gm, '');
  return ler('portoes/xss/mural.html').replace('/*CODIGO*/', () => codigo);
}
