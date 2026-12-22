import type { IdPortao } from '../portoes/lista';
import { missoes } from './pt-missoes';
import { portaoAcesso } from './pt-portao-acesso';
import { portaoSql } from './pt-portao-sql';
import { portaoXss } from './pt-portao-xss';

type TextoPortao = { titulo: string; missao: string };

const portoes: Record<IdPortao, TextoPortao> = {
  sql: {
    titulo: 'Injeção de SQL',
    missao: 'Entre como rei sem saber a senha dele.',
  },
  xss: {
    titulo: 'XSS',
    missao: 'Faça o mural de recados executar um script seu.',
  },
  acesso: {
    titulo: 'Controle de acesso',
    missao: 'Abra um baú que pertence a outra pessoa.',
  },
  senhas: {
    titulo: 'Senhas mal guardadas',
    missao: 'Descubra as senhas por trás dos hashes roubados.',
  },
};

export const pt = {
  pularParaPortoes: 'Pular para os portões',
  comecar: 'Começar pelo portão 1',
  titulo: 'Invada o Castelo',
  apresentacao:
    'Este castelo foi construído com falhas de propósito. Ataque cada portão, entenda por que funcionou e veja o mesmo ataque falhar depois da correção.',
  tituloPortoes: 'Os quatro portões',
  numeroPortao: (numero: number) => `Portão ${numero}`,
  emConstrucao: 'Em construção',
  atacar: 'Atacar',
  voltarAosPortoes: 'Voltar aos portões',
  portoes,
  portaoSql,
  missoes,
  portaoXss,
  portaoAcesso,
  tituloEtapas: 'O que acontece em cada portão',
  etapas: [
    { nome: 'Missão', descricao: 'Você recebe um objetivo.' },
    { nome: 'Ataque', descricao: 'Tenta invadir, com até três dicas.' },
    { nome: 'Explicação', descricao: 'Vê o código vulnerável e entende a falha.' },
    { nome: 'Correção', descricao: 'Compara com o código seguro.' },
    { nome: 'Prova', descricao: 'Repete o ataque e ele falha.' },
  ],
  tituloAvisos: 'Antes de atacar',
  avisos: [
    {
      titulo: 'Só com autorização',
      texto:
        'Use estas técnicas apenas em sistemas seus ou com autorização de quem é responsável por eles. Fora disso, pode ser crime.',
    },
    {
      titulo: 'Tudo fica no seu navegador',
      texto:
        'O que você digita não é enviado a lugar nenhum. Usuários, senhas e dados do castelo são fictícios.',
    },
    {
      titulo: 'Em um sistema real',
      texto:
        'Estas proteções ficam no servidor, porque o visitante consegue alterar o que roda no navegador. Aqui tudo roda no navegador para ser seguro e didático.',
    },
  ],
  rodape: 'Projeto educativo de Henrique Souza',
};

// Uma tradução futura (en.ts) deve seguir este mesmo formato.
export type Textos = typeof pt;
