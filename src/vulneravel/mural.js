// @ts-check
// ATENÇÃO: código vulnerável de propósito, usado só no portão de XSS.
// Ele roda isolado num iframe sem acesso ao site. Não copie para um sistema real.

/** @typedef {{ autor: string, texto: string }} Recado */

/**
 * Monta o HTML de um recado juntando textos.
 * @param {Recado} recado
 */
export const montarRecado = (recado) =>
  `<li><strong>${recado.autor}</strong><p>${recado.texto}</p></li>`;

/**
 * @param {Element} lista
 * @param {Recado[]} recados
 */
export function mostrarRecados(lista, recados) {
  // A falha: innerHTML lê o recado como HTML. Uma tag digitada vira um elemento de verdade.
  lista.innerHTML = recados.map(montarRecado).join('');
}
