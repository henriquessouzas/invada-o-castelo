// @ts-check
// Versão corrigida do mural: o recado entra na página só como texto.

/** @typedef {{ autor: string, texto: string }} Recado */

/**
 * @param {Element} lista
 * @param {Recado[]} recados
 */
export function mostrarRecados(lista, recados) {
  const documento = lista.ownerDocument;
  lista.replaceChildren(
    ...recados.map(({ autor, texto }) => {
      const item = documento.createElement('li');
      const nome = documento.createElement('strong');
      const paragrafo = documento.createElement('p');
      // textContent nunca lê HTML. Um "<img>" digitado aparece na tela como "<img>".
      nome.textContent = autor;
      paragrafo.textContent = texto;
      item.append(nome, paragrafo);
      return item;
    }),
  );
}
