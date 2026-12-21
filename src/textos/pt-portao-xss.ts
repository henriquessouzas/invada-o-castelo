export const portaoXss = {
  missao: {
    titulo: '1. Missão',
    texto:
      'Na taverna do castelo, qualquer pessoa pode deixar um recado no mural. O guarda lê o mural toda noite. Se um recado conseguir rodar código, ele roda no navegador de quem estiver lendo. Esse ataque se chama XSS, sigla em inglês para cross-site scripting.',
    objetivo: 'Seu objetivo é deixar um recado que faça o mural executar alert().',
    normal: 'Para ver o uso normal, escreva um recado comum, como "Bom dia".',
    isolamento:
      'O mural roda num quadro isolado, sem acesso ao resto do site e sem internet. Seu script só consegue mexer no próprio mural.',
  },

  campos: { autor: 'Seu nome', texto: 'Recado' },
  autorPadrao: 'Visitante',

  ataque: {
    titulo: '2. Ataque',
    enviar: 'Pregar no mural',
    limpar: 'Limpar mural',
    limpo: 'Mural limpo. Só ficaram os recados da taverna.',
    html: 'HTML que o mural vai montar',
    legenda: 'O que você digita aparece em destaque.',
    mural: 'Mural de recados, versão vulnerável',
    naoCarregou:
      'O mural não carregou. Alguns navegadores embutidos bloqueiam quadros isolados. Tente abrir o site no Chrome, no Edge ou no Firefox.',
    aindaFechado: 'A explicação e a correção aparecem aqui quando o mural executar alert().',
    verExplicacao: 'Entender o que aconteceu',
  },

  dicas: [
    'Escreva `<b>Oi</b>` no recado. Se o texto ficar em negrito, o mural está lendo seu recado como HTML.',
    'Uma tag `<script>` colocada assim não roda. Mas atributos de evento rodam quando o evento acontece: uma imagem que não carrega dispara o `onerror`.',
    'Escreva `<img src=x onerror=alert(1)>` no recado.',
  ],

  resultado: {
    esperando: 'Pregando o recado...',
    semScript: 'Recado publicado. Nenhum script rodou.',
    invadiu: (texto: string) => `Portão invadido! O mural executou alert(${JSON.stringify(texto)}).`,
  },

  explicacao: {
    titulo: '3. Explicação',
    abertura:
      'O mural montou o HTML juntando textos e entregou tudo ao innerHTML. O navegador não sabe o que era do castelo e o que era seu: leu sua tag como parte da página. Este foi o HTML que abriu o portão:',
    pecasTitulo: 'Peças comuns desse ataque',
    pecas: [
      { codigo: '<img src=x onerror=...>', efeito: 'A imagem não existe. Quando ela falha, o navegador roda o código do onerror.' },
      { codigo: '<details open ontoggle=...>', efeito: 'O details já nasce aberto, e isso dispara o ontoggle.' },
      { codigo: '<script>', efeito: 'Colocada pelo innerHTML, essa tag não roda. Por isso os ataques usam atributos de evento.' },
    ],
    risco:
      'Num site de verdade, o script rodaria com a sessão de quem lesse o mural. Ele poderia ler o que aparece na tela, enviar pedidos em nome da pessoa ou mostrar um formulário falso pedindo a senha.',
  },

  correcao: {
    titulo: '4. Correção',
    texto:
      'A versão segura cria cada elemento pelo código e coloca o recado com textContent. Assim, o navegador nunca lê o recado como HTML: um "<" aparece na tela como "<".',
    vulneravel: 'Vulnerável',
    seguro: 'Seguro',
    react:
      'No React, escrever {texto} já trata o recado como texto. O dangerouslySetInnerHTML faz o mesmo que o innerHTML vulnerável.',
    csp: 'Esta página também tem uma segunda camada: uma CSP que só aceita scripts dos arquivos do site. O mural vulnerável tem uma CSP própria, mais frouxa, só para o ataque funcionar.',
    nota: 'Estes são os arquivos que rodam nos murais desta página. Em um sistema real, o servidor também precisa tratar os recados antes de guardar e de mostrar.',
  },

  prova: {
    titulo: '5. Prova',
    texto: 'Seu recado já está preenchido. Pregue no mural corrigido e veja o que acontece. Depois, tente outros.',
    mural: 'Mural de recados, versão corrigida',
    repetir: 'Repetir o ataque',
    concluido:
      'O mesmo ataque falhou. O mural mostrou seu recado como texto, sem rodar nada. Você concluiu este portão.',
  },
};
