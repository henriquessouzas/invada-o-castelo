import type { MissaoSql } from '../gerador/missoes-sql';

/** Textos que dependem da missão sorteada. */
export function textosDaMissao(missao: MissaoSql) {
  switch (missao.molde) {
    case 'credenciais':
    case 'parenteses': {
      const { alvo, tabela, colunaNome, lugar } = missao;
      const parenteses = missao.molde === 'parenteses';
      return {
        conceito: parenteses ? 'Login com parênteses' : 'Login com texto entre aspas',
        contexto: `O porteiro da ${lugar} confere quem entra procurando o nome e a senha na tabela ${tabela}.`,
        objetivo: `Entre como ${alvo.nome} sem saber a senha.`,
        exemplo: `Para ver um login normal, use o usuário ${missao.conta.usuario} com a senha ${missao.conta.senha}.`,
        dicas: parenteses
          ? [
              'Desta vez, cada comparação está entre parênteses. Olhe quantos estão abertos antes do seu texto.',
              'Se você fechar só a aspa, sobra um parêntese aberto e o banco acusa erro. Feche a aspa e o parêntese.',
              `Escreva \`${alvo.nome}') --\` no usuário e qualquer coisa na senha.`,
            ]
          : [
              `O usuário entra entre aspas simples, comparado com a coluna ${colunaNome}.`,
              'Feche o texto com uma aspa e use -- para o banco ignorar o resto da linha.',
              `Escreva \`${alvo.nome}' --\` no usuário e qualquer coisa na senha.`,
            ],
        explicacao: parenteses
          ? 'Os parênteses não protegem a consulta. Eles só mudam o que o atacante precisa fechar antes de escrever os próprios comandos.'
          : 'A aspa fechou o texto antes da hora, e os dois hifens fizeram o banco ignorar a conferência da senha.',
        sucesso: `Missão cumprida! Você entrou sem precisar da senha de ${alvo.nome}.`,
      };
    }
    case 'numerico':
      return {
        conceito: 'Campo numérico sem aspas',
        contexto: `A ${missao.lugar} empresta ${missao.tabela} pelo número. A consulta só deveria mostrar os públicos.`,
        objetivo: `Leia o documento secreto "${missao.secreto}".`,
        exemplo: `Números públicos: ${missao.publicos.join(', ')}.`,
        dicas: [
          'O número entra na consulta sem aspas. Você não precisa fechar nenhum texto.',
          'Depois do número, dá para acrescentar condições com OR. Mas a parte que exige "publico = 1" continua lá, a menos que você a desligue.',
          'Escreva `0 OR 1=1 --` no número.',
        ],
        explicacao:
          'Sem aspas, tudo o que vem depois do número já é comando. O OR fez a condição valer para todas as linhas, e o -- desligou a exigência de ser público.',
        sucesso: `Missão cumprida! "${missao.secreto}" apareceu na lista.`,
      };
    case 'uniao':
      return {
        conceito: 'UNION em uma busca',
        contexto: `A loja da ${missao.lugar} busca ${missao.tabelaItens} pelo nome. No mesmo banco, a tabela ${missao.tabelaContas} guarda as colunas ${missao.colunaNome} e ${missao.colunaSenha}.`,
        objetivo: `Descubra a senha de ${missao.alvo}.`,
        exemplo: `Para ver uma busca normal, procure por ${missao.exemploDeBusca}.`,
        dicas: [
          'A busca mostra duas colunas. UNION junta a esse resultado as linhas de uma segunda consulta, desde que ela também tenha duas colunas.',
          'Feche o texto com uma aspa, acrescente UNION SELECT com duas colunas da outra tabela e termine com --.',
          `Escreva \`' UNION SELECT ${missao.colunaNome}, ${missao.colunaSenha} FROM ${missao.tabelaContas} --\` na busca.`,
        ],
        explicacao:
          'O UNION SELECT acrescentou à lista as linhas de outra tabela. Uma busca inofensiva virou um jeito de ler qualquer dado do banco.',
        sucesso: `Missão cumprida! A senha de ${missao.alvo} apareceu na lista.`,
      };
  }
}

export const missoes = {
  titulo: 'Missões de injeção de SQL',
  apresentacao:
    'Cada missão é montada a partir de um código. O mesmo código sempre gera a mesma missão, então dá para repetir ou passar para outra pessoa.',
  sortear: 'Sortear nova missão',
  codigoRotulo: 'Código da missão',
  abrir: 'Abrir',
  codigoInvalido: 'Use de 1 a 6 letras ou números.',
  codigoAtual: (codigo: string) => `Missão ${codigo}`,
  treinar: 'Treinar com missões geradas',
  campos: { usuario: 'Usuário', senha: 'Senha', numero: 'Número', busca: 'Busca' },
  enviar: 'Enviar',
  resultado: {
    acessoNegado: 'Acesso negado. O banco não encontrou ninguém com esses dados.',
    entrou: (nome: string, papel: string) => `Você entrou como ${nome}, com o papel de ${papel}.`,
    linhas: (quantidade: number) =>
      quantidade === 0 ? 'Nenhum resultado.' : `O banco devolveu ${quantidade} ${quantidade === 1 ? 'linha' : 'linhas'}.`,
    legitimo: 'Isso também funcionaria na versão segura, então não conta como ataque.',
  },
  explicacao: {
    abertura: 'Esta foi a consulta que cumpriu a missão:',
  },
  correcao: {
    texto:
      'A versão segura usa o mesmo modelo, mas troca cada campo por "?" e envia o texto digitado em separado, pelo bind.',
    modelo: 'Modelo desta missão',
    consultaSegura: 'Consulta segura gerada',
    vulneravel: 'Vulnerável',
    seguro: 'Seguro',
  },
  prova: {
    concluido: 'O mesmo ataque falhou na versão segura. Você concluiu esta missão. Que tal sortear outra?',
  },
};
