/**
 * Troca cada {campo} por "?" e devolve os valores na ordem certa para o bind.
 * Um campo dentro de aspas, como '%{busca}%', vira '%' || ? || '%':
 * as partes fixas continuam sendo texto, e o valor digitado vai separado.
 */
export function prepararConsultaSegura(modelo: string, valores: Record<string, string>) {
  const parametros: string[] = [];
  const consulta = modelo.replace(
    /'([^'{]*)\{(\w+)\}([^']*)'|\{(\w+)\}/g,
    (_, antes?: string, campoEntreAspas?: string, depois?: string, campoSolto?: string) => {
      parametros.push(valores[campoEntreAspas ?? campoSolto ?? ''] ?? '');
      if (!campoEntreAspas) return '?';
      return [antes && `'${antes}'`, '?', depois && `'${depois}'`].filter(Boolean).join(' || ');
    },
  );
  return { consulta, parametros };
}
