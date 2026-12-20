// Todos os nomes, senhas e itens são inventados para o jogo.

/** Contas que podem ser o alvo da missão. O papel é o que o banco devolve ao entrar. */
export const ALVOS = [
  { nome: 'rei', papel: 'rei' },
  { nome: 'rainha', papel: 'rainha' },
  { nome: 'arquimago', papel: 'arquimago' },
  { nome: 'tesoureira', papel: 'tesoureira' },
];

export const PESSOAS = [
  { nome: 'ferreira', papel: 'artesao' },
  { nome: 'bardo', papel: 'artista' },
  { nome: 'cavaleira', papel: 'guarda' },
  { nome: 'escudeiro', papel: 'guarda' },
  { nome: 'curandeira', papel: 'servo' },
  { nome: 'cozinheiro', papel: 'servo' },
  { nome: 'mensageira', papel: 'servo' },
  { nome: 'jardineiro', papel: 'servo' },
];

export const PALAVRAS = [
  'coroa', 'ferro', 'lua', 'sopa', 'dragao', 'vento',
  'pedra', 'rio', 'trigo', 'lanterna', 'corvo', 'neve',
];

export const LUGARES = [
  'torre norte', 'biblioteca', 'tesouraria', 'cozinha real', 'ponte levadiça', 'sala do trono',
];

export const TABELAS_DE_CONTAS = ['usuarios', 'guardas', 'moradores', 'membros'];
export const COLUNAS_DE_NOME = ['nome', 'login', 'apelido'];
export const COLUNAS_DE_SENHA = ['senha', 'chave', 'segredo'];
export const COLUNAS_DE_PAPEL = ['papel', 'cargo'];

export const TABELAS_DE_DOCUMENTOS = ['pergaminhos', 'mapas', 'cartas', 'diarios'];
export const DOCUMENTOS_PUBLICOS = [
  'Canções da colheita', 'História do castelo', 'Guia dos jardins',
  'Regras do torneio', 'Cardápio do banquete', 'Calendário das feiras',
];
export const DOCUMENTOS_SECRETOS = [
  'Mapa da passagem secreta', 'Receita da poção de invisibilidade',
  'Planta do cofre real', 'Lista de espiões do reino',
];

export const TABELAS_DE_ITENS = ['itens', 'mercadorias', 'pocoes'];
export const ITENS = [
  'Poção de cura', 'Escudo de carvalho', 'Capa de lã', 'Lanterna de bronze',
  'Corda de cânhamo', 'Mapa do reino', 'Bota de couro',
];
