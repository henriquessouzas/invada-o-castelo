import { useEffect, useRef, useState } from 'react';
import { pt } from '../../textos/pt';
import { lerMensagemDoMural, type Recado, type VersaoDoMural } from './mensagens';

type Props = {
  versao: VersaoDoMural;
  titulo: string;
  recados: Recado[];
  aoMostrar: () => void;
  aoAlerta: (texto: string) => void;
};

const ALTURA_MINIMA = 160;
const ALTURA_MAXIMA = 720;
/** Se o mural não disser que está pronto nesse tempo, o navegador provavelmente bloqueou o iframe. */
const TEMPO_PARA_CARREGAR = 4000;

/**
 * O mural roda num iframe com sandbox="allow-scripts" e sem allow-same-origin.
 * Um script ali dentro não lê nada do site, não usa a rede e só fala com esta página por postMessage.
 */
export function Mural({ versao, titulo, recados, aoMostrar, aoAlerta }: Props) {
  const quadro = useRef<HTMLIFrameElement>(null);
  const [altura, setAltura] = useState<number | null>(null);
  const [carregou, setCarregou] = useState<boolean | null>(null);
  // Guarda a versão mais nova das funções sem recriar o ouvinte de mensagens.
  const atual = useRef({ recados, aoMostrar, aoAlerta });
  atual.current = { recados, aoMostrar, aoAlerta };

  useEffect(() => {
    const limite = window.setTimeout(() => setCarregou((atual) => atual ?? false), TEMPO_PARA_CARREGAR);
    function aoReceber(evento: MessageEvent) {
      const janela = quadro.current?.contentWindow;
      const mensagem = lerMensagemDoMural(evento, janela);
      if (!mensagem || !janela) return;
      if (mensagem.tipo === 'pronto') {
        setCarregou(true);
        // O destino '*' é o único possível para um iframe sem origem. Vão só os recados.
        janela.postMessage({ tipo: 'recados', recados: atual.current.recados }, '*');
      } else if (mensagem.tipo === 'altura') {
        setAltura(Math.min(Math.max(mensagem.altura, ALTURA_MINIMA), ALTURA_MAXIMA));
      } else if (mensagem.tipo === 'mostrado') {
        atual.current.aoMostrar();
      } else {
        atual.current.aoAlerta(mensagem.texto);
      }
    }
    window.addEventListener('message', aoReceber);
    return () => {
      window.clearTimeout(limite);
      window.removeEventListener('message', aoReceber);
    };
  }, []);

  return (
    <>
      <iframe
        ref={quadro}
        className="mural"
        src={`/mural/${versao}.html`}
        sandbox="allow-scripts"
        title={titulo}
        style={altura ? { height: altura } : undefined}
      />
      {carregou === false && <p role="alert">{pt.portaoXss.ataque.naoCarregou}</p>}
    </>
  );
}
