import { Sprite } from '../arte/Sprite';
import type { Portao } from '../portoes/lista';
import { enderecoDoPortao } from '../rota';
import type { Textos } from '../textos/pt';

type Props = { portao: Portao; numero: number; textos: Textos };

export function CartaoPortao({ portao, numero, textos }: Props) {
  const { titulo, missao } = textos.portoes[portao.id];
  const aberto = portao.estado === 'aberto';
  return (
    <li className="portao" data-portao={portao.id}>
      <div className="portao-arte">
        <span className="estandarte">
          <Sprite nome={portao.emblema} />
        </span>
        <Sprite nome={aberto ? 'portaoAberto' : 'portao'} className="portao-arco" />
        <span className="tocha">
          <Sprite nome="chama" className="chama" />
          <Sprite nome="suporte" />
        </span>
      </div>
      <div className="placa">
        <p className="portao-numero">{textos.numeroPortao(numero)}</p>
        <h3>{titulo}</h3>
        <p>{missao}</p>
        {aberto ? (
          <a
            className="botao portao-entrar"
            href={enderecoDoPortao(portao.id)}
            aria-label={`${textos.atacar}: ${titulo}`}
          >
            {textos.atacar}
          </a>
        ) : (
          <p className="portao-estado">{textos.emConstrucao}</p>
        )}
      </div>
    </li>
  );
}
