import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { Inicio } from '../src/componentes/Inicio';
import { PortaoAcesso } from '../src/portoes/acesso/PortaoAcesso';
import { PaginaMissoes } from '../src/portoes/sql/missoes/PaginaMissoes';
import { PortaoSql } from '../src/portoes/sql/PortaoSql';
import { PortaoXss } from '../src/portoes/xss/PortaoXss';
import { lerRota } from '../src/rota';
import { portoes } from '../src/portoes/lista';
import { pt } from '../src/textos/pt';

const html = renderToStaticMarkup(<Inicio />);

test('mostra os quatro portões na ordem planejada', () => {
  const ordem = [...html.matchAll(/data-portao="(\w+)"/g)].map((achado) => achado[1]);
  expect(ordem).toEqual(['sql', 'xss', 'acesso', 'senhas']);
  for (const { id } of portoes) expect(html).toContain(pt.portoes[id].titulo);
});

test('só os portões abertos têm link, e os outros aparecem como em construção', () => {
  expect([...html.matchAll(/href="(#\/portao\/\w+)"/g)].map((achado) => achado[1])).toEqual([
    '#/portao/sql',
    '#/portao/sql',
    '#/portao/xss',
    '#/portao/acesso',
  ]);
  expect(html).not.toContain('vercel.app');
  expect(html.split(pt.emConstrucao)).toHaveLength(1 + 1);
});

test('o endereço só escolhe o portão e ignora qualquer outro texto', () => {
  expect(lerRota('#/portao/sql')).toBe('sql');
  expect(lerRota('#/portao/sql/missoes')).toBe('missoes-sql');
  expect(lerRota('#/portao/xss')).toBe('xss');
  expect(lerRota('#/portao/acesso')).toBe('acesso');
  expect(lerRota('#/portao/acesso?id=101')).toBeNull();
  expect(lerRota('#/portao/senhas')).toBeNull();
  expect(lerRota('#/portao/sql/missoes?codigo=ABC123')).toBeNull();
  expect(lerRota('#__proto__')).toBeNull();
  expect(lerRota("#/portao/sql?usuario=rei' --")).toBeNull();
});

test('a tela de missões abre sem mostrar a explicação', () => {
  const pagina = renderToStaticMarkup(<PaginaMissoes />);
  expect(pagina).toContain(pt.missoes.titulo);
  expect(pagina).not.toContain(pt.portaoSql.explicacao.titulo);
});

test('a tela do portão de SQL começa sem mostrar a explicação', () => {
  const portao = renderToStaticMarkup(<PortaoSql />);
  expect(portao).toContain(pt.portoes.sql.missao);
  expect(portao).not.toContain(pt.portaoSql.explicacao.titulo);
});

test('a tela do portão de XSS começa sem mostrar a explicação', () => {
  const portao = renderToStaticMarkup(<PortaoXss />);
  expect(portao).toContain(pt.portoes.xss.missao);
  expect(portao).not.toContain(pt.portaoXss.explicacao.titulo);
});

test('a tela do portão de acesso avisa que a API é simulada e começa sem a explicação', () => {
  const portao = renderToStaticMarkup(<PortaoAcesso />);
  expect(portao).toContain('A API deste portão é simulada');
  expect(portao).not.toContain(pt.portaoAcesso.explicacao.titulo);
});

test('mostra os avisos de uso autorizado e de dados no navegador', () => {
  for (const { titulo, texto } of pt.avisos) {
    expect(html).toContain(titulo);
    expect(html).toContain(texto);
  }
});
