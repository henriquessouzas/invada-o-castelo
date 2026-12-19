# Invada o Castelo

Site educativo de cibersegurança com tema de castelo RPG. O visitante ataca um sistema vulnerável de propósito, entende por que funcionou e vê o mesmo ataque falhar depois da correção.

![Tela inicial com o castelo e os quatro portões na muralha](docs/tela-inicial.png)

## Situação atual

A tela inicial está pronta. Os quatro portões aparecem como "em construção":

1. Injeção de SQL
2. XSS
3. Controle de acesso
4. Senhas mal guardadas

Depois do portão de SQL, as missões também poderão ser geradas a partir de um código, com variações do mesmo conceito.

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
| `src/portoes.ts` | Lista e estado dos portões |
| `src/textos/pt.ts` | Todos os textos da tela |
| `src/componentes/` | Componentes React |
| `src/arte/` | Pixel art e o componente que a desenha |
| `src/estilos/` | Cores, fontes e layout |
| `testes/` | Testes com Vitest |

## Decisões técnicas

- **Pixel art em texto:** cada letra em `src/arte/sprites.ts` é um pixel. O componente `Sprite` transforma as linhas em SVG, então a arte é original, leve e fácil de alterar.
- **Fontes no próprio site:** nenhum pedido vai para servidores de terceiros.
- **CSP restrita:** `vercel.json` só libera arquivos do próprio site. O `vite.config.ts` lê o mesmo arquivo para que os bloqueios apareçam antes da publicação.
- **Textos separados:** um futuro `en.ts` deve seguir o tipo `Textos`.
- **Testes sem navegador simulado:** a tela é convertida em HTML com `react-dom/server`, sem biblioteca extra.

## Limitações

- Tudo roda no navegador para ser seguro e didático. Em um sistema real, as proteções ficam no servidor.
- Os testes conferem o conteúdo da tela, não o visual.

## Uso responsável

Use as técnicas apenas em sistemas seus ou com autorização. Todos os usuários, senhas e dados do projeto são fictícios.

## Créditos

As fontes Press Start 2P e Source Sans 3 usam a licença SIL Open Font License, incluída em `public/fontes/`.
