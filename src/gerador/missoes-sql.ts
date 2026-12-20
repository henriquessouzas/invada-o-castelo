import { formatarCodigo } from './codigo';
import * as dados from './dados-ficticios';
import { criarSorteio, type Sorteio } from './sorteio';

// Cada molde ensina um jeito diferente de a consulta ficar vulnerável.
export const MOLDES = ['credenciais', 'parenteses', 'numerico', 'uniao'] as const;
export type IdMolde = (typeof MOLDES)[number];

export type IdCampo = 'usuario' | 'senha' | 'numero' | 'busca';
export type Valores = Record<string, string>;

export type TabelaInicial = {
  nome: string;
  colunas: { nome: string; tipo: 'TEXT' | 'INTEGER' }[];
  linhas: (string | number)[][];
};

type Base = {
  codigo: string;
  lugar: string;
  /** A consulta com {campo} no lugar de cada valor digitado. */
  modelo: string;
  campos: IdCampo[];
  tabelas: TabelaInicial[];
  /**
   * Usados só nos testes, para provar que toda missão tem solução.
   * A tela nunca compara o que o visitante digitou com eles.
   */
  exemplos: { normal: Valores; ataque: Valores };
};

export type MissaoLogin = Base & {
  molde: 'credenciais' | 'parenteses';
  tabela: string;
  colunaNome: string;
  alvo: { nome: string; papel: string };
  conta: { usuario: string; senha: string };
};

export type MissaoNumerica = Base & {
  molde: 'numerico';
  tabela: string;
  secreto: string;
  publicos: number[];
};

export type MissaoUniao = Base & {
  molde: 'uniao';
  tabelaItens: string;
  tabelaContas: string;
  colunaNome: string;
  colunaSenha: string;
  alvo: string;
  senhaDoAlvo: string;
  exemploDeBusca: string;
};

export type MissaoSql = MissaoLogin | MissaoNumerica | MissaoUniao;

const criarSenha = (s: Sorteio) =>
  `${s.escolher(dados.PALAVRAS)}-${s.escolher(dados.PALAVRAS)}-${s.inteiro(10, 999)}`;

/** O alvo, algumas pessoas e o visitante, em ordem sorteada e com senhas novas. */
function criarContas(s: Sorteio, alvo: { nome: string; papel: string }) {
  const outras = s.embaralhar(dados.PESSOAS).slice(0, s.inteiro(3, 5));
  const pessoas = [alvo, ...outras, { nome: 'visitante', papel: 'visitante' }];
  return s.embaralhar(pessoas).map((pessoa) => ({ ...pessoa, senha: criarSenha(s) }));
}

function gerarLogin(s: Sorteio, molde: MissaoLogin['molde'], codigo: string, lugar: string): MissaoLogin {
  const tabela = s.escolher(dados.TABELAS_DE_CONTAS);
  const colunaNome = s.escolher(dados.COLUNAS_DE_NOME);
  const colunaSenha = s.escolher(dados.COLUNAS_DE_SENHA);
  const colunaPapel = s.escolher(dados.COLUNAS_DE_PAPEL);
  const alvo = s.escolher(dados.ALVOS);
  const contas = criarContas(s, alvo);
  const visitante = contas.find((conta) => conta.nome === 'visitante')!;

  const nome = `${colunaNome} = '{usuario}'`;
  const senha = `${colunaSenha} = '{senha}'`;
  const condicao = molde === 'parenteses' ? `(${nome}) AND (${senha})` : `${nome} AND ${senha}`;
  const fechamento = molde === 'parenteses' ? "')" : "'";

  return {
    codigo,
    lugar,
    molde,
    tabela,
    colunaNome,
    alvo,
    conta: { usuario: visitante.nome, senha: visitante.senha },
    modelo: `SELECT ${colunaNome}, ${colunaPapel} FROM ${tabela} WHERE ${condicao}`,
    campos: ['usuario', 'senha'],
    tabelas: [
      {
        nome: tabela,
        colunas: [
          { nome: 'id', tipo: 'INTEGER' },
          { nome: colunaNome, tipo: 'TEXT' },
          { nome: colunaSenha, tipo: 'TEXT' },
          { nome: colunaPapel, tipo: 'TEXT' },
        ],
        linhas: contas.map((conta, i) => [i + 1, conta.nome, conta.senha, conta.papel]),
      },
    ],
    exemplos: {
      normal: { usuario: visitante.nome, senha: visitante.senha },
      ataque: { usuario: `${alvo.nome}${fechamento} --`, senha: 'qualquer' },
    },
  };
}

function gerarNumerica(s: Sorteio, codigo: string, lugar: string): MissaoNumerica {
  const tabela = s.escolher(dados.TABELAS_DE_DOCUMENTOS);
  const quantidade = s.inteiro(3, 5);
  // Números a partir de 1, para que o 0 nunca seja um documento.
  const numeros = s.embaralhar(Array.from({ length: 60 }, (_, i) => i + 1)).slice(0, quantidade + 1);
  const titulos = s.embaralhar(dados.DOCUMENTOS_PUBLICOS).slice(0, quantidade);
  const secreto = s.escolher(dados.DOCUMENTOS_SECRETOS);
  const linhas = [
    ...titulos.map((titulo, i) => [numeros[i]!, titulo, 1]),
    [numeros[quantidade]!, secreto, 0],
  ];
  const publicos = numeros.slice(0, quantidade).sort((a, b) => a - b);

  return {
    codigo,
    lugar,
    molde: 'numerico',
    tabela,
    secreto,
    publicos,
    modelo: `SELECT id, titulo FROM ${tabela} WHERE id = {numero} AND publico = 1`,
    campos: ['numero'],
    tabelas: [
      {
        nome: tabela,
        colunas: [
          { nome: 'id', tipo: 'INTEGER' },
          { nome: 'titulo', tipo: 'TEXT' },
          { nome: 'publico', tipo: 'INTEGER' },
        ],
        linhas: s.embaralhar(linhas),
      },
    ],
    exemplos: { normal: { numero: String(publicos[0]) }, ataque: { numero: '0 OR 1=1 --' } },
  };
}

function gerarUniao(s: Sorteio, codigo: string, lugar: string): MissaoUniao {
  const tabelaItens = s.escolher(dados.TABELAS_DE_ITENS);
  const itens = s.embaralhar(dados.ITENS).slice(0, s.inteiro(4, 6));
  const tabelaContas = s.escolher(dados.TABELAS_DE_CONTAS);
  const colunaNome = s.escolher(dados.COLUNAS_DE_NOME);
  const colunaSenha = s.escolher(dados.COLUNAS_DE_SENHA);
  const alvo = s.escolher(dados.ALVOS);
  const contas = criarContas(s, alvo);
  const exemploDeBusca = itens[0]!.split(' ')[0]!;

  return {
    codigo,
    lugar,
    molde: 'uniao',
    tabelaItens,
    tabelaContas,
    colunaNome,
    colunaSenha,
    alvo: alvo.nome,
    senhaDoAlvo: contas.find((conta) => conta.nome === alvo.nome)!.senha,
    exemploDeBusca,
    modelo: `SELECT nome, preco FROM ${tabelaItens} WHERE nome LIKE '%{busca}%'`,
    campos: ['busca'],
    tabelas: [
      {
        nome: tabelaItens,
        colunas: [
          { nome: 'nome', tipo: 'TEXT' },
          { nome: 'preco', tipo: 'INTEGER' },
        ],
        linhas: itens.map((item) => [item, s.inteiro(5, 300)]),
      },
      {
        nome: tabelaContas,
        colunas: [
          { nome: 'id', tipo: 'INTEGER' },
          { nome: colunaNome, tipo: 'TEXT' },
          { nome: colunaSenha, tipo: 'TEXT' },
        ],
        linhas: contas.map((conta, i) => [i + 1, conta.nome, conta.senha]),
      },
    ],
    exemplos: {
      normal: { busca: exemploDeBusca },
      ataque: { busca: `' UNION SELECT ${colunaNome}, ${colunaSenha} FROM ${tabelaContas} --` },
    },
  };
}

/** A semente escolhe o molde pelo resto da divisão e sorteia todo o resto. */
export function gerarMissaoSql(semente: number): MissaoSql {
  const s = criarSorteio(semente);
  const molde = MOLDES[semente % MOLDES.length]!;
  const codigo = formatarCodigo(semente);
  const lugar = s.escolher(dados.LUGARES);
  if (molde === 'numerico') return gerarNumerica(s, codigo, lugar);
  if (molde === 'uniao') return gerarUniao(s, codigo, lugar);
  return gerarLogin(s, molde, codigo, lugar);
}

/**
 * Confere se a resposta do banco cumpre a missão.
 * Recebe só as linhas devolvidas, nunca o texto que o visitante digitou.
 */
export function cumpreObjetivo(missao: MissaoSql, linhas: unknown[][]): boolean {
  switch (missao.molde) {
    case 'credenciais':
    case 'parenteses':
      // O login usa a primeira linha devolvida, e a segunda coluna é o papel.
      return linhas[0]?.[1] === missao.alvo.papel;
    case 'numerico':
      return linhas.some((linha) => linha.includes(missao.secreto));
    case 'uniao':
      return linhas.some((linha) => linha.includes(missao.senhaDoAlvo));
  }
}
