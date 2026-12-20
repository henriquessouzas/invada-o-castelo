import { pt } from '../../textos/pt';

export type Credenciais = { usuario: string; senha: string };

export const CAMPOS_DE_LOGIN = [
  { id: 'usuario', rotulo: pt.portaoSql.login.usuario },
  { id: 'senha', rotulo: pt.portaoSql.login.senha },
];
