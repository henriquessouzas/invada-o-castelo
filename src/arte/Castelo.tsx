type PropsTorre = { x: number; topo: number; largura: number; janelas: [number, number][] };

const BASE = 72;

/** Torre feita de retângulos: contorno, pedra, luz lateral, ameias e janelas acesas. */
function Torre({ x, topo, largura, janelas }: PropsTorre) {
  const ameias = Array.from({ length: Math.ceil((largura + 2) / 4) }, (_, i) => x - 1 + i * 4);
  return (
    <g>
      <rect className="castelo-contorno" x={x - 2} y={topo} width={largura + 4} height={5} />
      <rect className="castelo-contorno" x={x - 1} y={topo} width={largura + 2} height={BASE - topo} />
      <rect className="castelo-pedra" x={x} y={topo + 5} width={largura} height={BASE - topo} />
      <rect className="castelo-luz" x={x + largura - 2} y={topo + 5} width={2} height={BASE - topo} />
      <rect className="castelo-luz" x={x - 1} y={topo + 1} width={largura + 2} height={3} />
      {ameias.map((posicao) => (
        <rect key={posicao} className="castelo-contorno" x={posicao} y={topo - 3} width={2} height={3} />
      ))}
      {janelas.map(([dx, dy]) => (
        <rect key={`${dx}-${dy}`} className="castelo-janela" x={x + dx} y={topo + dy} width={2} height={4} />
      ))}
    </g>
  );
}

/** Castelo ao fundo do título. É decorativo, por isso fica escondido dos leitores de tela. */
export function Castelo() {
  return (
    <svg className="castelo" viewBox="0 0 112 72" shapeRendering="crispEdges" aria-hidden="true">
      <path className="castelo-lua" d="M88 4h8v2h2v2h2v8h-2v2h-2v2h-8v-2h-2v-2h-2V8h2V6h2z" />
      <path className="castelo-estrela" d="M6 10h1v1H6zM22 4h1v1h-1zM36 16h1v1h-1zM74 8h1v1h-1zM104 26h1v1h-1zM14 28h1v1h-1zM78 22h1v1h-1z" />
      <Torre x={46} topo={18} largura={20} janelas={[[5, 11], [13, 11], [9, 22]]} />
      <path className="castelo-mastro" d="M55 2h1v13h-1z" />
      <path className="castelo-bandeira" d="M56 2h9v2h-2v2h2v2h-9z" />
      <Torre x={28} topo={34} largura={12} janelas={[[5, 11]]} />
      <Torre x={72} topo={34} largura={12} janelas={[[5, 11]]} />
      <Torre x={8} topo={46} largura={14} janelas={[[6, 11]]} />
      <Torre x={90} topo={46} largura={14} janelas={[[6, 11]]} />
      <Torre x={22} topo={56} largura={68} janelas={[]} />
    </svg>
  );
}
