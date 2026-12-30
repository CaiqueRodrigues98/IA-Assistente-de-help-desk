import { useRef, useState } from "react";
import { Avatar } from "./components/Avatar";
import type { EstadoAvatar } from "./types";

type MensagemChat = {
  id: number;
  autor: "usuario" | "assistente";
  texto: string;
};

type RespostaChat = {
  tipo: "trecho";
  conteudo: string;
};

type EventoStream =
  | RespostaChat
  | { tipo: "fim" }
  | { tipo: "erro"; mensagem: string };

type MensagemAPI = {
  role: "user" | "assistant";
  content: string;
};

const estilos = `
  :root {
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    color: #211d2b;
    background: #f7f5fb;
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-optical-sizing: auto;
  }

  * {
    box-sizing: border-box;
  }

  body {
    min-width: 320px;
    min-height: 100vh;
    margin: 0;
  }

  button,
  input {
    font: inherit;
  }

  .page {
    display: grid;
    min-height: 100vh;
    place-items: center;
    padding: 40px 20px;
  }

  .assistant {
    width: min(100%, 1000px);
  }

  .intro {
    margin-bottom: 24px;
    text-align: center;
  }

  .eyebrow {
    margin: 0 0 8px;
    color: #6d28d9;
    font-size: 0.78rem;
    font-weight: 750;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  h1 {
    margin: 0;
    font-size: clamp(1.8rem, 5vw, 2.5rem);
    letter-spacing: -0.04em;
  }

  .subtitle {
    margin: 10px 0 0;
    color: #655f70;
    line-height: 1.6;
  }

  .content-grid {
    display: grid;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: 20px;
    align-items: stretch;
  }

  .avatar-panel,
  .chat-panel {
    border: 1px solid #e8e2f2;
    border-radius: 24px;
    background: #ffffff;
    box-shadow: 0 12px 35px rgb(52 32 83 / 7%);
  }

  .avatar-panel {
    display: flex;
    min-height: 420px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    padding: 24px;
    background: linear-gradient(160deg, #ffffff 12%, #f0eaff 100%);
  }

  .avatar {
    display: block;
    width: min(100%, 270px);
    height: auto;
    overflow: visible;
  }

  .status {
    margin: 8px 0 0;
    color: #4c1d95;
    font-size: 1.05rem;
    font-weight: 700;
    text-align: center;
  }

  .chat-panel {
    display: flex;
    min-height: 420px;
    flex-direction: column;
    padding: clamp(20px, 4vw, 30px);
  }

  .chat-panel h2 {
    margin: 0;
    font-size: 1.15rem;
  }

  .chat-instructions {
    margin: 8px 0 18px;
    color: #655f70;
    line-height: 1.5;
  }

  .chat-history {
    display: flex;
    min-height: 190px;
    max-height: 340px;
    flex: 1;
    flex-direction: column;
    gap: 12px;
    overflow-y: auto;
    padding: 4px 2px 16px;
  }

  .empty-chat {
    margin: auto;
    color: #777181;
    text-align: center;
  }

  .chat-message {
    max-width: 88%;
    margin: 0;
    padding: 12px 15px;
    border-radius: 16px;
    line-height: 1.5;
    overflow-wrap: anywhere;
    white-space: pre-wrap;
  }

  .chat-message.usuario {
    align-self: flex-end;
    border-bottom-right-radius: 5px;
    background: #6d28d9;
    color: #ffffff;
  }

  .chat-message.assistente {
    align-self: flex-start;
    border: 1px solid #e8e2f2;
    border-bottom-left-radius: 5px;
    background: #f7f5fb;
    color: #211d2b;
  }

  .chat-form {
    display: flex;
    gap: 10px;
    padding-top: 14px;
    border-top: 1px solid #eeeaf4;
  }

  .chat-input {
    width: 100%;
    min-width: 0;
    min-height: 48px;
    padding: 10px 14px;
    border: 1px solid #dcd5e8;
    border-radius: 14px;
    background: #ffffff;
    color: #211d2b;
  }

  .chat-input:focus-visible,
  .send-button:focus-visible {
    outline: 3px solid #c4b5fd;
    outline-offset: 3px;
  }

  .send-button {
    min-width: 96px;
    min-height: 48px;
    padding: 0 16px;
    border: 0;
    border-radius: 14px;
    background: #6d28d9;
    color: #ffffff;
    cursor: pointer;
    font-weight: 700;
    transition: background-color 180ms ease, opacity 180ms ease;
  }

  .send-button:hover:not(:disabled) {
    background: #5b21b6;
  }

  .send-button:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .chat-error {
    margin: 12px 0 0;
    color: #b42318;
    font-size: 0.92rem;
    line-height: 1.5;
  }

  @media (max-width: 680px) {
    .page {
      padding: 28px 16px;
    }

    .content-grid {
      grid-template-columns: 1fr;
    }

    .avatar-panel {
      min-height: 290px;
    }

    .avatar {
      width: min(100%, 230px);
    }

    .chat-panel {
      min-height: 400px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    * ,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

const rotulosEstado: Record<EstadoAvatar, string> = {
  parado: "Estou aqui quando precisar.",
  ouvindo: "Estou acompanhando sua mensagem.",
  pensando: "Um instante, estou pensando.",
  falando: "Aqui vai a resposta!",
};

function interpretarEvento(data: string): EventoStream {
  let valor: unknown;
  try {
    valor = JSON.parse(data);
  } catch {
    throw new Error("O servidor enviou um trecho em formato inválido.");
  }

  if (typeof valor !== "object" || valor === null || !("tipo" in valor)) {
    throw new Error("O servidor enviou um evento inválido.");
  }

  if (valor.tipo === "trecho" && "conteudo" in valor && typeof valor.conteudo === "string") {
    return { tipo: "trecho", conteudo: valor.conteudo };
  }
  if (valor.tipo === "fim") {
    return { tipo: "fim" };
  }
  if (valor.tipo === "erro" && "mensagem" in valor && typeof valor.mensagem === "string") {
    return { tipo: "erro", mensagem: valor.mensagem };
  }

  throw new Error("O servidor enviou um evento desconhecido.");
}

export function App() {
  const [estado, setEstado] = useState<EstadoAvatar>("parado");
  const [texto, setTexto] = useState("");
  const [mensagens, setMensagens] = useState<MensagemChat[]>([]);
  const [aguardando, setAguardando] = useState(false);
  const [erro, setErro] = useState("");
  const proximoId = useRef(0);

  function adicionarMensagem(autor: MensagemChat["autor"], conteudo: string) {
    proximoId.current += 1;
    const id = proximoId.current;
    setMensagens((atuais) => [
      ...atuais,
      { id, autor, texto: conteudo },
    ]);
    return id;
  }

  async function enviarMensagem(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const mensagem = texto.trim();
    if (!mensagem || aguardando) {
      return;
    }

    adicionarMensagem("usuario", mensagem);
    setTexto("");
    setErro("");
    setAguardando(true);
    setEstado("pensando");

    try {
      const historico: MensagemAPI[] = [
        ...mensagens.map<MensagemAPI>((item) => ({
          role: item.autor === "usuario" ? "user" : "assistant",
          content: item.texto,
        })),
        { role: "user", content: mensagem },
      ];
      const respostaHttp = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream",
        },
        body: JSON.stringify({ historico }),
      });

      if (!respostaHttp.ok) {
        throw new Error(`O servidor respondeu com o erro ${respostaHttp.status}.`);
      }

      const leitor = respostaHttp.body?.getReader();
      if (!leitor) {
        throw new Error("O servidor não iniciou a transmissão da resposta.");
      }

      const decodificador = new TextDecoder();
      let buffer = "";
      let idResposta: number | null = null;
      let recebeuFim = false;

      while (true) {
        const { value, done } = await leitor.read();
        buffer += decodificador.decode(value, { stream: !done });
        buffer = buffer.replace(/\r\n/g, "\n");

        let separador = buffer.indexOf("\n\n");
        while (separador !== -1) {
          const eventoTexto = buffer.slice(0, separador);
          buffer = buffer.slice(separador + 2);
          const data = eventoTexto
            .split("\n")
            .filter((linha) => linha.startsWith("data:"))
            .map((linha) => linha.slice(5).trimStart())
            .join("\n");

          if (data) {
            const eventoStream = interpretarEvento(data);
            if (eventoStream.tipo === "erro") {
              throw new Error(eventoStream.mensagem);
            }
            if (eventoStream.tipo === "fim") {
              recebeuFim = true;
              break;
            }

            if (idResposta === null) {
              idResposta = adicionarMensagem("assistente", eventoStream.conteudo);
            } else {
              const respostaId = idResposta;
              setMensagens((atuais) =>
                atuais.map((item) =>
                  item.id === respostaId
                    ? { ...item, texto: item.texto + eventoStream.conteudo }
                    : item,
                ),
              );
            }
            setEstado("falando");
          }

          separador = buffer.indexOf("\n\n");
        }

        if (done || recebeuFim) {
          break;
        }
      }

      if (!recebeuFim) {
        throw new Error("A transmissão foi encerrada antes da resposta terminar.");
      }
    } catch (falha) {
      if (falha instanceof TypeError) {
        setErro(
          "Não foi possível conectar ao backend. Verifique se a API está rodando em http://127.0.0.1:8000.",
        );
      } else {
        setErro(
          falha instanceof Error
            ? `Não foi possível obter a resposta: ${falha.message}`
            : "Ocorreu um erro inesperado ao falar com o backend.",
        );
      }
    } finally {
      setEstado("parado");
      setAguardando(false);
    }
  }

  function atualizarTexto(valor: string) {
    setTexto(valor);
    if (!aguardando) {
      setEstado(valor.trim() ? "ouvindo" : "parado");
    }
  }

  return (
    <>
      <style>{estilos}</style>
      <main className="page">
        <div className="assistant">
          <header className="intro">
            <p className="eyebrow">Assistente virtual</p>
            <h1>Assistente de help desk</h1>
            <p className="subtitle">
              Descreva sua dúvida para receber orientações passo a passo.
            </p>
          </header>

          <div className="content-grid">
            <section className="avatar-panel" aria-label="Avatar do assistente">
              <Avatar estado={estado} />
              <p className="status" aria-live="polite">
                {rotulosEstado[estado]}
              </p>
            </section>

            <section className="chat-panel" aria-labelledby="chat-title">
              <h2 id="chat-title">Conversa</h2>
              <p className="chat-instructions">
                Escreva sua mensagem e pressione Enter ou clique em Enviar.
              </p>

              <div className="chat-history" aria-live="polite" aria-relevant="additions text">
                {mensagens.length === 0 ? (
                  <p className="empty-chat">
                    Sua conversa aparecerá aqui. Como posso ajudar?
                  </p>
                ) : (
                  mensagens.map((mensagem) => (
                    <p
                      key={mensagem.id}
                      className={`chat-message ${mensagem.autor}`}
                    >
                      {mensagem.texto}
                    </p>
                  ))
                )}
              </div>

              <form className="chat-form" onSubmit={enviarMensagem}>
                <input
                  className="chat-input"
                  type="text"
                  value={texto}
                  onChange={(evento) => atualizarTexto(evento.target.value)}
                  placeholder="Digite sua mensagem..."
                  aria-label="Sua mensagem"
                  autoComplete="off"
                  disabled={aguardando}
                />
                <button
                  className="send-button"
                  type="submit"
                  disabled={aguardando || !texto.trim()}
                >
                  {aguardando ? "Aguarde..." : "Enviar"}
                </button>
              </form>

              {erro && (
                <p className="chat-error" role="alert">
                  {erro}
                </p>
              )}
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
