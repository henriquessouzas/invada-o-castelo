# Invada o Castelo

Site educativo de cibersegurança com tema de castelo RPG. O visitante ataca um sistema vulnerável de propósito, entende por que funcionou e vê o mesmo ataque falhar depois da correção.

![Tela inicial com o castelo e os quatro portões na muralha](docs/tela-inicial.png)

## Situação atual

| Portão | Estado |
| --- | --- |
| 1. Injeção de SQL | Pronto |
| 2. XSS | Em construção |
| 3. Controle de acesso | Em construção |
| 4. Senhas mal guardadas | Em construção |

Cada portão segue cinco etapas: missão, ataque, explicação, correção e prova. Na prova, o visitante repete o próprio ataque na versão corrigida e ele falha.

Próximo passo: missões de SQL geradas a partir de um código, com variações do mesmo conceito.

## Como rodar

É preciso ter Node.js 22.12 ou mais recente.

```bash
npm install
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm test` | Roda os testes |
| `npm run build` | Confere os tipos e gera o site em `dist` |
| `npm run preview` | Abre o site gerado, com os mesmos cabeçalhos de segurança da Vercel |

## Organização

| Caminho | Conteúdo |
| --- | --- |
| `src/vulneravel/` | Código inseguro de propósito, identificado por comentário |
| `src/seguro/` | Versões corrigidas |
| `src/portoes/lista.ts` | Lista e estado dos portões |
| `src/portoes/sql/` | Banco, regras e tela do portão de SQL |
| `src/rota.ts` | Escolhe a tela pelo endereço |
| `src/textos/` | Todos os textos da tela |
| `src/componentes/` | Componentes React |
| `src/arte/` | Pixel art e o componente que a desenha |
| `src/estilos/` | Cores, fontes e layout |
| `testes/` | Testes com Vitest |

## Decisões técnicas

- **Banco de verdade no navegador:** o sql.js roda o SQLite em WebAssembly. Ele só é baixado quando o portão de SQL é aberto.
- **Ataque reconhecido pelo resultado:** há invasão quando o banco vulnerável dá acesso de rei e o login seguro, com um banco novo, não daria. O texto digitado não é comparado com uma resposta pronta, então `rei' --`, `OR`, `UNION` e outros caminhos funcionam.
- **Código exibido é o código que roda:** a etapa de correção mostra os próprios arquivos de `src/vulneravel` e `src/seguro`.
- **Endereço sem ataques:** a URL só escolhe o portão. Qualquer texto extra é ignorado.
- **Pixel art em texto:** cada letra em `src/arte/sprites.ts` é um pixel. O componente `Sprite` transforma as linhas em SVG, então a arte é original, leve e fácil de alterar.
- **Fontes no próprio site:** nenhum pedido vai para servidores de terceiros.
- **CSP restrita:** `vercel.json` só libera arquivos do próprio site. A permissão `wasm-unsafe-eval` existe apenas para o WebAssembly do SQLite. O `vite.config.ts` lê o mesmo arquivo para que os bloqueios apareçam antes da publicação.
- **Textos separados:** um futuro `en.ts` deve seguir o tipo `Textos`.
- **Testes sem navegador simulado:** a tela é convertida em HTML com `react-dom/server`, sem biblioteca extra.

## Limitações

- Tudo roda no navegador para ser seguro e didático. Em um sistema real, as proteções ficam no servidor.
- Os testes cobrem as regras do ataque e o conteúdo inicial das telas. Cliques e visual foram conferidos no navegador.
- Uma consulta infinita digitada de propósito pode travar a aba. Basta recarregar a página.
- O progresso não fica salvo ao sair do portão.

## Uso responsável

Use as técnicas apenas em sistemas seus ou com autorização. Todos os usuários, senhas e dados do projeto são fictícios.

## Créditos

As fontes Press Start 2P e Source Sans 3 usam a licença SIL Open Font License, incluída em `public/fontes/`.
