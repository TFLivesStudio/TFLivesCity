import { useEffect, useState } from 'react';
import { checkHealth } from './health';
import type { ServiceState } from './health';

const stateLabels: Record<ServiceState, string> = {
  checking: 'Comprobando servidor',
  online: 'API conectada',
  offline: 'API no disponible',
};

export function App() {
  const [state, setState] = useState<ServiceState>('checking');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4000);
    let active = true;
    void checkHealth(fetch, controller.signal)
      .then((result) => {
        if (active) setState(result);
      })
      .finally(() => window.clearTimeout(timer));
    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [attempt]);

  return (
    <main className="shell">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          TFL
        </span>{' '}
        TFLives Studio
      </div>
      <section className="content" aria-labelledby="title">
        <p className="eyebrow">Entorno de desarrollo</p>
        <h1 id="title">
          TFL<span>City</span>
        </h1>
        <p className="lead">La base técnica del mundo virtual está en construcción.</p>
        <div className="service" aria-live="polite">
          <span className={'status-dot ' + state} aria-hidden="true" />
          <div>
            <strong>{stateLabels[state]}</strong>
            <p>API de desarrollo local</p>
          </div>
          <button
            type="button"
            disabled={state === 'checking'}
            onClick={() => {
              setState('checking');
              setAttempt((value) => value + 1);
            }}
          >
            Comprobar
          </button>
        </div>
        <p className="note">
          Esta pantalla verifica la conexión real; todavía no contiene el juego.
        </p>
      </section>
      <footer>TFLCity · P004 / Fundamentos</footer>
    </main>
  );
}
