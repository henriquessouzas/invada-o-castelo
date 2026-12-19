import type { SqlJsStatic } from 'sql.js';
import enderecoWasm from 'sql.js/dist/sql-wasm-browser.wasm?url';

/** Baixa o SQLite só quando o portão é aberto, para a tela inicial continuar leve. */
export async function carregarSql(): Promise<SqlJsStatic> {
  const { default: iniciar } = await import('sql.js');
  return iniciar({ locateFile: () => enderecoWasm });
}
