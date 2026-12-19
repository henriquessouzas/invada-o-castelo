import { paleta, sprites, type NomeSprite } from './sprites';

type Faixa = { x: number; y: number; largura: number; letra: string };

/** Junta pixels vizinhos de mesma cor em uma faixa, para gerar menos elementos no SVG. */
function emFaixas(linhas: string[]): Faixa[] {
  return linhas.flatMap((linha, y) =>
    [...linha.matchAll(/([^.])\1*/g)].map((trecho) => ({
      x: trecho.index,
      y,
      largura: trecho[0].length,
      letra: trecho[0][0]!,
    })),
  );
}

export function Sprite({ nome, className }: { nome: NomeSprite; className?: string }) {
  const linhas = sprites[nome];
  return (
    <svg
      className={className}
      viewBox={`0 0 ${linhas[0]!.length} ${linhas.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {emFaixas(linhas).map(({ x, y, largura, letra }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={largura} height={1} style={{ fill: paleta[letra] }} />
      ))}
    </svg>
  );
}
