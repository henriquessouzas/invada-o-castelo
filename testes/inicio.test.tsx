import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { Inicio } from '../src/componentes/Inicio';
import { portoes } from '../src/portoes';
import { pt } from '../src/textos/pt';

const html = renderToStaticMarkup(<Inicio />);

test('mostra os quatro portões na ordem planejada', () => {
  const ordem = [...html.matchAll(/data-portao="(\w+)"/g)].map((achado) => achado[1]);
  expect(ordem).toEqual(['sql', 'xss', 'acesso', 'senhas']);
  for (const { id } of portoes) expect(html).toContain(pt.portoes[id].titulo);
});

test('todos os portões aparecem como em construção', () => {
  expect(html.split(pt.emConstrucao)).toHaveLength(portoes.length + 1);
});

test('mostra os avisos de uso autorizado e de dados no navegador', () => {
  for (const { titulo, texto } of pt.avisos) {
    expect(html).toContain(titulo);
    expect(html).toContain(texto);
  }
});
