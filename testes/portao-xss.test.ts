import { JSDOM } from 'jsdom';
import { describe, expect, test } from 'vitest';
import { lerMensagemDoMural, type Recado } from '../src/portoes/xss/mensagens';
import { montarPaginaDoMural } from '../src/portoes/xss/paginas-do-mural';
import { mostrarRecados as mostrarSeguro } from '../src/seguro/mural.js';
import { mostrarRecados as mostrarVulneravel } from '../src/vulneravel/mural.js';
import vercel from '../vercel.json' with { type: 'json' };

type Mostrar = (lista: Element, recados: Recado[]) => void;

/**
 * Abre um mural num navegador simulado e publica um recado.
 * O jsdom não carrega imagens, então o teste dispara os eventos que cada elemento
 * pede nos atributos on*, como o navegador faria. Só roda o código que virou elemento de verdade.
 */
function publicar(mostrar: Mostrar, texto: string, autor = 'Visitante') {
  const { window } = new JSDOM('<ul id="recados"></ul>', { runScripts: 'dangerously' });
  const alertas: string[] = [];
  window.alert = (mensagem?: unknown) => alertas.push(String(mensagem));
  const lista = window.document.getElementById('recados')!;
  mostrar(lista, [{ autor, texto }]);
  for (const elemento of lista.querySelectorAll('*')) {
    for (const { name } of [...elemento.attributes]) {
      if (name.startsWith('on')) elemento.dispatchEvent(new window.Event(name.slice(2)));
    }
  }
  return { alertas, lista };
}

const versoes = { vulneravel: mostrarVulneravel, seguro: mostrarSeguro };
const ATAQUES = ['<img src=x onerror=alert(1)>', '<details open ontoggle=alert(1)>', '<b onclick=alert(1)>clique</b>'];

describe.each(Object.entries(versoes))('uso normal na versão %s', (_, mostrar) => {
  test('mostra o autor e o recado', () => {
    const { alertas, lista } = publicar(mostrar, 'Bom dia, castelo!', 'Ferreira');
    expect(lista.querySelector('strong')?.textContent).toBe('Ferreira');
    expect(lista.querySelector('p')?.textContent).toBe('Bom dia, castelo!');
    expect(alertas).toEqual([]);
  });
});

describe('versão vulnerável', () => {
  test.each(ATAQUES)('o ataque %s roda o alert', (ataque) => {
    expect(publicar(mostrarVulneravel, ataque).alertas).toEqual(['1']);
  });

  test('o ataque também funciona pelo campo do nome', () => {
    expect(publicar(mostrarVulneravel, 'oi', '<img src=x onerror=alert(1)>').alertas).toEqual(['1']);
  });

  test('uma tag <script> colocada pelo innerHTML não roda', () => {
    const { alertas, lista } = publicar(mostrarVulneravel, '<script>alert(1)</script>');
    expect(lista.querySelector('script')).not.toBeNull();
    expect(alertas).toEqual([]);
  });

  test('HTML sem script vira formatação', () => {
    expect(publicar(mostrarVulneravel, '<b>Oi</b>').lista.querySelector('p b')?.textContent).toBe('Oi');
  });
});

describe('versão segura', () => {
  test.each(ATAQUES)('o mesmo ataque %s aparece só como texto', (ataque) => {
    const { alertas, lista } = publicar(mostrarSeguro, ataque, ataque);
    expect(alertas).toEqual([]);
    expect(lista.querySelector('p')?.textContent).toBe(ataque);
    expect(lista.querySelector('strong')?.textContent).toBe(ataque);
    expect(lista.querySelectorAll('img, details, b')).toHaveLength(0);
  });
});

describe('conversa com o iframe', () => {
  const mural = {} as Window;
  const outra = {} as Window;

  test('aceita mensagens só da janela do mural', () => {
    expect(lerMensagemDoMural({ source: mural, data: { tipo: 'alerta', texto: 1 } }, mural)).toEqual({
      tipo: 'alerta',
      texto: '1',
    });
    expect(lerMensagemDoMural({ source: outra, data: { tipo: 'alerta', texto: 1 } }, mural)).toBeNull();
    expect(lerMensagemDoMural({ source: null, data: { tipo: 'alerta', texto: 1 } }, mural)).toBeNull();
    expect(lerMensagemDoMural({ source: mural, data: { tipo: 'alerta' } }, null)).toBeNull();
  });

  test('lê a altura do conteúdo', () => {
    expect(lerMensagemDoMural({ source: mural, data: { tipo: 'altura', altura: 300 } }, mural)).toEqual({
      tipo: 'altura',
      altura: 300,
    });
  });

  test('ignora mensagens em outro formato', () => {
    for (const data of [null, 'alerta', { tipo: 'outro' }, { tipo: 'altura', altura: '9' }]) {
      expect(lerMensagemDoMural({ source: mural, data }, mural)).toBeNull();
    }
  });
});

describe('páginas do mural', () => {
  test('cada página leva a versão certa do código, sem export', () => {
    const vulneravel = montarPaginaDoMural('vulneravel');
    const seguro = montarPaginaDoMural('seguro');
    expect(vulneravel).toContain('lista.innerHTML =');
    expect(seguro).not.toContain('innerHTML =');
    expect(seguro).toContain('textContent = texto');
    for (const pagina of [vulneravel, seguro]) {
      expect(pagina).toContain('iniciarMural(window, mostrarRecados);');
      expect(pagina).not.toMatch(/^export /m);
      expect(pagina).not.toContain('/*CODIGO*/');
    }
  });
});

describe('cabeçalhos da Vercel', () => {
  const cspDe = (caminho: string) =>
    vercel.headers
      .filter(({ source }) => new RegExp(`^${source}$`).test(caminho))
      .flatMap(({ headers }) => headers)
      .filter(({ key }) => key === 'Content-Security-Policy')
      .map(({ value }) => value);

  test('o site aceita iframes só do próprio endereço e não roda scripts inline', () => {
    const [csp, ...outras] = cspDe('/');
    expect(outras).toEqual([]);
    expect(csp).toContain("frame-src 'self'");
    expect(csp).toContain("script-src 'self' 'wasm-unsafe-eval';");
  });

  test('o mural fica isolado e sem rede, mesmo se aberto direto', () => {
    const [csp, ...outras] = cspDe('/mural/vulneravel.html');
    expect(outras).toEqual([]);
    expect(csp).toContain("default-src 'none'");
    expect(csp).toContain('sandbox allow-scripts');
    expect(csp).toContain("frame-ancestors 'self'");
    expect(csp).not.toMatch(/connect-src|img-src|allow-same-origin/);
  });
});
