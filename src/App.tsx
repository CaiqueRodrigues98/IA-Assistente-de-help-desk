import { useState } from "react";
import { Avatar } from "./components/Avatar";
import type { EstadoAvatar } from "./types";

const estados: { valor: EstadoAvatar; rotulo: string }[] = [
  { valor: "parado", rotulo: "Parado" },
  { valor: "ouvindo", rotulo: "Ouvindo" },
  { valor: "pensando", rotulo: "Pensando" },
  { valor: "falando", rotulo: "Falando" },
];

const mensagens: Record<EstadoAvatar, string> = {
  parado: "Estou aqui quando precisar.",
  ouvindo: "Pode falar, estou ouvindo.",
  pensando: "Um instante, estou pensando.",
  falando: "Aqui vai a resposta!",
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

  button {
    font: inherit;
  }

  .page {
    display: grid;
    min-height: 100vh;
    place-items: center;
    padding: 40px 20px;
  }

  .assistant {
    width: min(100%, 900px);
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
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
    gap: 20px;
    align-items: stretch;
  }

  .avatar-panel,
  .controls-panel {
    border: 1px solid #e8e2f2;
    border-radius: 24px;
    background: #ffffff;
    box-shadow: 0 12px 35px rgb(52 32 83 / 7%);
  }

  .avatar-panel {
    display: flex;
    min-height: 340px;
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
  }

  .controls-panel {
    padding: clamp(22px, 4vw, 34px);
  }

  .controls-panel h2 {
    margin: 0;
    font-size: 1.15rem;
  }

  .instructions {
    margin: 8px 0 20px;
    color: #655f70;
    line-height: 1.5;
  }

  .state-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .state-button {
    min-height: 52px;
    border: 1px solid #dcd5e8;
    border-radius: 14px;
    background: #ffffff;
    color: #373143;
    cursor: pointer;
    font-weight: 650;
    transition: border-color 180ms ease, background-color 180ms ease, color 180ms ease, transform 180ms ease;
  }

  .state-button:hover {
    border-color: #8b5cf6;
    transform: translateY(-1px);
  }

  .state-button[aria-pressed="true"] {
    border-color: #6d28d9;
    background: #6d28d9;
    color: #ffffff;
  }

  .state-button:focus-visible {
    outline: 3px solid #c4b5fd;
    outline-offset: 3px;
  }

  .response {
    min-height: 72px;
    margin-top: 20px;
    padding: 16px;
    border-radius: 14px;
    background: #f7f5fb;
  }

  .response-label {
    margin: 0 0 5px;
    color: #655f70;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .response-text {
    margin: 0;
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
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export function App() {
  const [estado, setEstado] = useState<EstadoAvatar>("parado");

  return (
    <>
      <style>{estilos}</style>
      <main className="page">
        <div className="assistant">
          <header className="intro">
            <p className="eyebrow">Demonstração de portfólio</p>
            <h1>Assistente de help desk</h1>
            <p className="subtitle">
              Escolha um estado para ver o avatar reagir.
            </p>
          </header>

          <div className="content-grid">
            <section className="avatar-panel" aria-label="Avatar do assistente">
              <Avatar estado={estado} />
              <p className="status" aria-live="polite">
                {mensagens[estado]}
              </p>
            </section>

            <section className="controls-panel" aria-labelledby="controls-title">
              <h2 id="controls-title">Estados do assistente</h2>
              <p className="instructions">
                Use os botões para alternar entre as animações.
              </p>

              <div className="state-list">
                {estados.map(({ valor, rotulo }) => (
                  <button
                    key={valor}
                    className="state-button"
                    type="button"
                    aria-pressed={estado === valor}
                    onClick={() => setEstado(valor)}
                  >
                    {rotulo}
                  </button>
                ))}
              </div>

              <div className="response">
                <p className="response-label">Estado atual</p>
                <p className="response-text" aria-live="polite">
                  {mensagens[estado]}
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
