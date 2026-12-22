# Invada o Castelo

Site educativo de cibersegurança com tema de castelo RPG. O visitante ataca um sistema vulnerável de propósito, entende por que funcionou e vê o mesmo ataque falhar depois da correção.

![Tela inicial com o castelo e os quatro portões na muralha](docs/tela-inicial.png)

## Situação atual

| Portão | Estado |
| --- | --- |
| 1. Injeção de SQL | Pronto |
| 2. XSS | Pronto |
| 3. Controle de acesso | Pronto |
| 4. Senhas mal guardadas | Em construção |

Cada portão segue cinco etapas: missão, ataque, explicação, correção e prova. Na prova, o visitante repete o próprio ataque na versão corrigida e ele falha.

### Missões geradas

Depois do portão de SQL, o visitante pode treinar com missões sorteadas. Cada missão vem de um código de 6 caracteres, e o mesmo código sempre gera a mesma missão.

| Molde | O que ensina |
| --- | --- |
| Login com aspas | Fechar o texto e comentar o resto com `--` |
| Login com parênteses | Fechar também os parênteses |
| Campo numérico | Injetar sem aspas e desligar uma condição |
| Busca com UNION | Ler outra tabela pela busca |

Tabelas, colunas, pessoas, senhas e alvos mudam a cada código.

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
| `src/gerador/` | Sorteio com semente, códigos e moldes das missões |
| `src/portoes/sql/missoes/` | Banco e tela das missões geradas |
| `src/portoes/xss/` | Mural isolado, conversa com o iframe e tela do portão de XSS |
| `src/portoes/acesso/` | API simulada e tela do portão de controle de acesso |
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
- **Missões com semente:** o algoritmo mulberry32 transforma o código em uma sequência fixa de sorteios. O molde depende do código, e o resto vem da sequência. O alfabeto do código não tem I, L, O e U, para não confundir com números.
- **Uma consulta, duas versões:** cada missão guarda um modelo com `{campo}`. A versão vulnerável troca o campo pelo texto digitado; a segura troca por `?` e envia o texto pelo `bind`.
- **Toda missão tem solução:** os testes geram 150 missões de cada molde e conferem, em todas, o uso normal nas duas versões e um ataque que funciona só na vulnerável.
- **Endereço sem ataques:** a URL só escolhe a tela. Códigos de missão e ataques nunca são lidos dela.
- **Mural isolado:** no portão de XSS, o mural roda num iframe com `sandbox="allow-scripts"` e sem `allow-same-origin`. Um script ali dentro não lê nada do site, não usa a rede e só fala com a página por `postMessage`. A página confere `event.source` antes de aceitar uma mensagem, porque todo iframe sem origem própria aparece como `"null"`.
- **XSS reconhecido pela execução:** o mural troca o `alert` por um aviso para a página. Só código que realmente rodou consegue chamá-lo, então `onerror`, `ontoggle` e outros caminhos funcionam.
- **API simulada:** no portão de controle de acesso, o "servidor" é uma função que recebe a sessão e o número do baú e devolve um status e um corpo, como uma API HTTP. A tela avisa que nenhum pedido sai do navegador.
- **Baú alheio reconhecido pela resposta:** há invasão quando a API entrega um baú cujo dono não é o visitante, seja qual for o número pedido. A versão segura responde 404 tanto para um baú alheio quanto para um que não existe, para não revelar quais existem.
- **Páginas do mural geradas no build:** um plugin em `vite.config.ts` junta `src/portoes/xss/mural.html` com uma versão de `mural.js` e gera `/mural/vulneravel.html` e `/mural/seguro.html`. O script fica dentro da página porque um iframe sem origem própria não consegue baixar módulos do site.
- **Pixel art em texto:** cada letra em `src/arte/sprites.ts` é um pixel. O componente `Sprite` transforma as linhas em SVG, então a arte é original, leve e fácil de alterar.
- **Fontes no próprio site:** nenhum pedido vai para servidores de terceiros.
- **CSP restrita:** `vercel.json` só libera arquivos do próprio site. A permissão `wasm-unsafe-eval` existe apenas para o WebAssembly do SQLite, e `frame-src 'self'` impede o mural de navegar para fora do site. As páginas do mural têm uma CSP própria: aceitam scripts inline, para o ataque funcionar, mas bloqueiam qualquer acesso à rede e se isolam com `sandbox` mesmo se abertas direto. O `vite.config.ts` lê o mesmo arquivo para que os bloqueios apareçam antes da publicação.
- **Textos separados:** um futuro `en.ts` deve seguir o tipo `Textos`.
- **Testes das telas sem navegador simulado:** a tela é convertida em HTML com `react-dom/server`.
- **jsdom nos testes de XSS:** para saber se um recado roda código, o teste precisa de um DOM de verdade. O jsdom cria esse DOM no Node e executa os atributos de evento, como um navegador.

## Limitações

- Tudo roda no navegador para ser seguro e didático. Em um sistema real, as proteções ficam no servidor.
- Os testes cobrem as regras do ataque e o conteúdo inicial das telas. Cliques e visual foram conferidos no navegador.
- Uma consulta infinita digitada de propósito pode travar a aba. Basta recarregar a página.
- Alguns navegadores embutidos em outros aplicativos bloqueiam iframes com `sandbox`. Nesse caso, o mural não carrega e a tela avisa. No Chrome, no Edge e no Firefox funciona.
- O progresso não fica salvo ao sair do portão.

## Uso responsável

Use as técnicas apenas em sistemas seus ou com autorização. Todos os usuários, senhas e dados do projeto são fictícios.

## Créditos

As fontes Press Start 2P e Source Sans 3 usam a licença SIL Open Font License, incluída em `public/fontes/`.
