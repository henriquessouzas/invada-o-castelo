export const portaoAcesso = {
  missao: {
    titulo: '1. Missão',
    texto:
      'O castelo guarda os pertences de todos em baús numerados. Você já entrou na sua conta, e a tela só mostra os seus baús. Quando você abre um, ela pede o conteúdo ao servidor pelo número.',
    objetivo: 'Seu objetivo é abrir um baú que pertence a outra pessoa.',
    simulada:
      'A API deste portão é simulada: o "servidor" é uma função que roda no seu navegador, e nenhum pedido sai dele.',
  },

  seusBaus: 'Seus baús',
  campos: { id: 'Número do baú' },
  pedido: 'Pedido que vai ao servidor',
  legenda: 'Só o número muda. A sessão diz ao servidor quem está pedindo.',
  semSessao: 'sem sessão',
  sair: 'Sair da conta',
  entrar: 'Entrar na conta',

  ataque: {
    titulo: '2. Ataque',
    enviar: 'Enviar pedido',
    aindaFechado: 'A explicação e a correção aparecem aqui quando você abrir o baú de outra pessoa.',
    verExplicacao: 'Entender o que aconteceu',
  },

  dicas: [
    'Abra um dos seus baús e olhe o pedido. O que muda nele quando você troca de baú?',
    'Seus baús são o `104` e o `107`. Os números seguem uma ordem, então deve haver outros por perto. A tela não mostra, mas o servidor pode entregar.',
    'Troque o número por `101` e envie o pedido.',
  ],

  resultado: {
    resposta: (status: number) => `Resposta do servidor: ${status}`,
    seu: 'Este baú é seu. O servidor entregou o conteúdo, como deveria.',
    naoEncontrado: 'O servidor não entregou nenhum baú com esse número.',
    semLogin: 'O servidor recusou porque o pedido foi sem sessão. O login ele confere.',
    invadiu: (dono: string) => `Baú invadido! O dono é outra pessoa (${dono}), e o servidor entregou mesmo assim.`,
  },

  explicacao: {
    titulo: '3. Explicação',
    abertura:
      'O servidor conferiu se você tinha entrado na conta, mas não conferiu se o baú era seu. Este foi o pedido que abriu o baú de outra pessoa:',
    pecasTitulo: 'O que precisa ser conferido',
    pecas: [
      { codigo: 'Autenticação', efeito: 'Quem é você? O servidor conferiu, pela sessão.' },
      { codigo: 'Autorização', efeito: 'Você pode abrir este baú? Ninguém conferiu. Essa é a falha.' },
    ],
    tela: 'Esconder os outros baús na tela não protege nada. O visitante pode mudar o pedido sem passar pela tela, como você fez.',
    nome: 'Essa falha é conhecida como IDOR, sigla em inglês para referência direta e insegura a um objeto.',
  },

  correcao: {
    titulo: '4. Correção',
    texto:
      'A versão segura compara o dono do baú com o usuário da sessão, a cada pedido. O usuário vem sempre da sessão, nunca de algo que o visitante possa escrever no pedido.',
    vulneravel: 'Vulnerável',
    seguro: 'Seguro',
    numeros:
      'Trocar os números por códigos difíceis de adivinhar ajuda, mas não substitui a conferência: um código pode vazar em um link ou em uma mensagem.',
    nota: 'Estes são os arquivos que rodam nesta página. Em um sistema real, essa conferência fica no servidor, porque o visitante consegue alterar o que roda no navegador.',
  },

  prova: {
    titulo: '5. Prova',
    texto: 'O número que você usou já está preenchido. Envie para a API corrigida e veja o que acontece. Depois, tente outros.',
    repetir: 'Repetir o ataque',
    concluido:
      'O mesmo ataque falhou. O servidor viu que o baú não é seu e respondeu como se ele não existisse. Você concluiu este portão.',
  },
};
