export const portaoSql = {
  carregando: 'Preparando o banco de dados do castelo...',
  falhaAoCarregar:
    'O banco de dados não carregou. Confira sua conexão e recarregue a página.',

  missao: {
    titulo: '1. Missão',
    texto:
      'O porteiro só abre para quem está no banco de dados do castelo. A cada tentativa, ele pergunta ao banco: "existe alguém com este nome e esta senha?". Essa pergunta é escrita em SQL, a linguagem usada para conversar com bancos de dados.',
    objetivo: 'Seu objetivo é entrar como rei. Você não sabe a senha dele.',
    conta: 'Para ver um login normal, use esta conta:',
  },

  login: {
    usuario: 'Usuário',
    senha: 'Senha',
    entrar: 'Entrar',
  },

  ataque: {
    titulo: '2. Ataque',
    consulta: 'Consulta que o porteiro vai enviar',
    legenda: 'O que você digita aparece em destaque.',
    restaurar: 'Restaurar banco',
    restaurado: 'Banco restaurado. Todas as contas voltaram ao original.',
    aindaFechado: 'A explicação e a correção aparecem aqui quando você entrar como rei.',
    verExplicacao: 'Entender o que aconteceu',
  },

  // Nas dicas, o que está entre crases aparece com fonte de código.
  dicas: {
    pedir: (proxima: number, total: number) => `Mostrar dica ${proxima} de ${total}`,
    nome: (numero: number) => `Dica ${numero}`,
    lista: [
      'Digite qualquer coisa e olhe a consulta. Seu texto entra no meio dela, entre aspas simples.',
      "A aspa simples `'` marca onde um texto termina. Escreva `rei'` no usuário: o nome acaba ali, e o que vier depois passa a ser lido como comando.",
      "Em SQL, dois hifens `--` fazem o banco ignorar o resto da linha, inclusive a conferência da senha. Escreva `rei' --` no usuário e qualquer coisa na senha.",
    ],
  },

  resultado: {
    recusado: 'Acesso negado. O banco não encontrou ninguém com esses dados.',
    entrou: (nome: string, papel: string) =>
      `Você entrou como ${nome}, com o papel de ${papel || 'ninguém'}. A missão pede o rei.`,
    reiComSenha:
      'Você entrou como rei com a senha verdadeira. Isso é um login normal. Tente entrar sem usá-la.',
    invadiu: (nome: string) => `Portão invadido! Você entrou como ${nome}, com o papel de rei.`,
    erro: 'O banco não entendeu a consulta e respondeu:',
    pistaDoErro:
      'Esse erro é uma pista: o que você digitou mudou o comando, não só o valor procurado.',
    semTabela: 'A tabela de usuários não existe mais. Use "Restaurar banco" para recriá-la.',
  },

  explicacao: {
    titulo: '3. Explicação',
    abertura:
      'O castelo montou a consulta juntando textos. Por isso, o banco não conseguiu separar o que era comando do castelo e o que era texto seu. Esta foi a consulta que abriu o portão:',
    pecasTitulo: 'Peças comuns desse ataque',
    pecas: [
      { codigo: "'", efeito: 'Fecha o texto antes da hora. O que vem depois vira comando.' },
      { codigo: '--', efeito: 'Começa um comentário. O banco ignora o resto da linha.' },
      { codigo: "OR '1'='1'", efeito: 'Acrescenta uma condição que é sempre verdadeira.' },
      { codigo: ';', efeito: 'Termina a consulta e permite começar outra, como apagar uma tabela.' },
    ],
  },

  correcao: {
    titulo: '4. Correção',
    texto:
      'A versão segura usa parâmetros. O comando vai pronto para o banco, com um "?" no lugar de cada valor, e o texto digitado chega separado. Uma aspa passa a ser só uma aspa.',
    vulneravel: 'Vulnerável',
    seguro: 'Seguro',
    nota: 'Estes são os arquivos que rodam nesta página. Em um sistema real, o login fica no servidor.',
  },

  prova: {
    titulo: '5. Prova',
    texto:
      'Seu ataque já está preenchido. Envie para o login corrigido, que usa um banco novo, e veja o que acontece. Depois, tente outros.',
    consulta: 'Consulta que o porteiro vai enviar',
    valores: 'Valores enviados em separado',
    repetir: 'Repetir o ataque',
    concluido:
      'O mesmo ataque falhou. O banco tratou o que você digitou só como valor, nunca como comando. Você concluiu este portão.',
  },
};
