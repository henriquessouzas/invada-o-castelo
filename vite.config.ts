import react from '@vitejs/plugin-react';
import type { Connect, Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { VERSOES_DO_MURAL } from './src/portoes/xss/mensagens.ts';
import { montarPaginaDoMural } from './src/portoes/xss/paginas-do-mural.ts';
import vercel from './vercel.json' with { type: 'json' };

// O `npm run preview` usa os mesmos cabeçalhos da Vercel.
// Assim, um bloqueio da CSP aparece no computador antes da publicação.
// No `npm run dev`, só o mural recebe esses cabeçalhos: o Vite injeta scripts
// na página principal para recarregar a tela, e a CSP do site bloquearia esses scripts.
const regras = vercel.headers.map(({ source, headers }) => ({
  caminho: new RegExp(`^${source}$`),
  headers,
}));

const aplicarCabecalhos: Connect.NextHandleFunction = (requisicao, resposta, seguir) => {
  const caminho = (requisicao.url ?? '/').split('?')[0]!;
  for (const regra of regras) {
    if (!regra.caminho.test(caminho)) continue;
    for (const { key, value } of regra.headers) resposta.setHeader(key, value);
  }
  seguir();
};

/** Gera /mural/vulneravel.html e /mural/seguro.html, as páginas que rodam no iframe do portão de XSS. */
function paginasDoMural(): Plugin {
  return {
    name: 'paginas-do-mural',
    configureServer(servidor) {
      servidor.middlewares.use((requisicao, resposta, seguir) => {
        const versao = VERSOES_DO_MURAL.find((nome) => requisicao.url === `/mural/${nome}.html`);
        if (!versao) return seguir();
        aplicarCabecalhos(requisicao, resposta, () => {
          resposta.setHeader('Content-Type', 'text/html; charset=utf-8');
          resposta.end(montarPaginaDoMural(versao));
        });
      });
    },
    configurePreviewServer(servidor) {
      servidor.middlewares.use(aplicarCabecalhos);
    },
    generateBundle() {
      for (const versao of VERSOES_DO_MURAL) {
        this.emitFile({ type: 'asset', fileName: `mural/${versao}.html`, source: montarPaginaDoMural(versao) });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), paginasDoMural()],
  test: { include: ['testes/**/*.test.{ts,tsx}'] },
});
