// CÓDIGO VULNERÁVEL DE PROPÓSITO. Não use em um sistema real.

export function montarConsultaVulneravel(modelo: string, valores: Record<string, string>) {
  // A falha: cada {campo} é trocado pelo texto digitado, sem separação.
  return modelo.replace(/\{(\w+)\}/g, (_, campo: string) => valores[campo] ?? '');
}
