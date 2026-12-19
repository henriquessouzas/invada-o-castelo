// Lista dos portões, na ordem em que aparecem na muralha.
// Os textos de cada um ficam em src/textos, usando o mesmo `id`.
export const portoes = [
  { id: 'sql', emblema: 'livro', estado: 'em-construcao' },
  { id: 'xss', emblema: 'recado', estado: 'em-construcao' },
  { id: 'acesso', emblema: 'bau', estado: 'em-construcao' },
  { id: 'senhas', emblema: 'chave', estado: 'em-construcao' },
] as const;

export type Portao = (typeof portoes)[number];
export type IdPortao = Portao['id'];
