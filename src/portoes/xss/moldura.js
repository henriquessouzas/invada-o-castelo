// @ts-check
// Roda dentro do iframe do mural, junto com uma das versões de mostrarRecados.
// Recebe os recados da página do castelo e avisa quando algum script chama alert().

/**
 * @param {Window} janela
 * @param {(lista: Element, recados: { autor: string, texto: string }[]) => void} mostrarRecados
 */
export function iniciarMural(janela, mostrarRecados) {
  // O iframe não tem origem própria (sandbox sem allow-same-origin), então '*' é o único destino possível.
  // Só sai daqui o que o visitante digitou, e só para a página que abriu o mural.
  /** @param {object} mensagem */
  const avisar = (mensagem) => janela.parent.postMessage(mensagem, '*');

  // Sem allow-modals, o alert nem apareceria. Aqui ele vira a prova de que um script rodou.
  janela.alert = (texto) => avisar({ tipo: 'alerta', texto: String(texto ?? '') });

  janela.addEventListener('message', (evento) => {
    // Só a página do castelo pode mandar recados para o mural.
    if (evento.source !== janela.parent) return;
    const { tipo, recados } = evento.data ?? {};
    const lista = janela.document.getElementById('recados');
    if (tipo !== 'recados' || !Array.isArray(recados) || !lista) return;
    mostrarRecados(lista, recados);
    avisar({ tipo: 'mostrado' });
  });

  // Avisa a altura do conteúdo sempre que ela muda, para o iframe não precisar de barra de rolagem.
  const corpo = janela.document.body;
  new ResizeObserver(() => {
    avisar({ tipo: 'altura', altura: Math.ceil(corpo.getBoundingClientRect().height) });
  }).observe(corpo);

  avisar({ tipo: 'pronto' });
}
