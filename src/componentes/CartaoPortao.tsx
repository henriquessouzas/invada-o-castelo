import { Sprite } from '../arte/Sprite';
import type { Portao } from '../portoes';
import type { Textos } from '../textos/pt';

type Props = { portao: Portao; numero: number; textos: Textos };

export function CartaoPortao({ portao, numero, textos }: Props) {
  const { titulo, missao } = textos.portoes[portao.id];
  return (
    <li className="portao" data-portao={portao.id}>
      <div className="portao-arte">
        <span className="estandarte">
          <Sprite nome={portao.emblema} />
        </span>
        <Sprite nome="portao" className="portao-arco" />
        <span className="tocha">
          <Sprite nome="chama" className="chama" />
          <Sprite nome="suporte" />
        </span>
      </div>
      <div className="placa">
        <p className="portao-numero">{textos.numeroPortao(numero)}</p>
        <h3>{titulo}</h3>
        <p>{missao}</p>
        <p className="portao-estado">{textos.emConstrucao}</p>
      </div>
    </li>
  );
}
