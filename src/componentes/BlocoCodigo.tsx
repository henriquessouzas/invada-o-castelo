type Props = { titulo: string; codigo: string; tipo: 'vulneravel' | 'seguro' };

export function BlocoCodigo({ titulo, codigo, tipo }: Props) {
  return (
    <figure className={`codigo codigo-${tipo}`}>
      <figcaption>{titulo}</figcaption>
      {/* tabIndex permite rolar o código para o lado pelo teclado. */}
      <pre tabIndex={0} aria-label={titulo}>
        <code>{codigo.trim()}</code>
      </pre>
    </figure>
  );
}
