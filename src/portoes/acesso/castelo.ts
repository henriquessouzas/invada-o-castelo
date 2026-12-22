// Dados fictícios da API simulada. Tudo fica na memória do navegador.

export type Bau = { id: number; dono: string; nome: string; conteudo: string };

export type Resposta =
  | { status: 200; corpo: Bau }
  | { status: 401 | 404; corpo: { erro: string } };

/** A sessão é um código que o servidor criou no login. Por ela, ele sabe quem fez o pedido. */
export type Servidor = { sessoes: Map<string, string>; baus: Bau[] };

export const VISITANTE = 'visitante';
export const SESSAO_DO_VISITANTE = 'k7f2-9qxd-31vb';

export const SERVIDOR: Servidor = {
  sessoes: new Map([[SESSAO_DO_VISITANTE, VISITANTE]]),
  baus: [
    { id: 101, dono: 'rei', nome: 'Baú real', conteudo: 'Coroa reserva e o mapa da passagem secreta' },
    { id: 102, dono: 'rainha', nome: 'Baú de viagem', conteudo: 'Cartas seladas do reino vizinho' },
    { id: 103, dono: 'tesoureira', nome: 'Cofre de moedas', conteudo: '900 moedas de ouro' },
    { id: 104, dono: VISITANTE, nome: 'Baú de roupas', conteudo: 'Capa de lã e botas' },
    { id: 105, dono: 'arquimago', nome: 'Baú de poções', conteudo: 'Receita da poção de invisibilidade' },
    { id: 106, dono: 'ferreira', nome: 'Caixa de ferramentas', conteudo: 'Molde da chave do portão norte' },
    { id: 107, dono: VISITANTE, nome: 'Baú de lanches', conteudo: 'Pão, queijo e duas maçãs' },
  ],
};
