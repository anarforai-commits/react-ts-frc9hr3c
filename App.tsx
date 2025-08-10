import * as React from 'react';
import './style.css';
import { MODES, ModeKey } from './modes';
import { useBreathing } from './useBreathing';

export default function App() {
  const [selected, setSelected] = React.useState<ModeKey | null>(null);
  const [running, setRunning] = React.useState(false);

  const mode = selected ? MODES[selected] : null;
  const { phase, progress, reset } = useBreathing(mode!, running);

  const scale =
    phase === 'inhale'
      ? 1 + 0.4 * progress
      : phase === 'exhale'
      ? 1.4 - 0.4 * progress
      : 1.4;

  React.useEffect(() => {
    if (phase) {
      document.body.classList.remove('inhale', 'hold', 'exhale');
      document.body.classList.add(phase);
    }
  }, [phase]);

  // Ana səhifə
  if (!selected) {
    return (
      <div className="app home">
        {/* Logo */}
        <div className="logo-container">
          <div className="logo-circle">
            <div className="logo-wave" />
          </div>
        </div>

        {/* Ad */}
        <h1 className="app-name">Nefesly</h1>

        {/* Quote */}
        <h2 className="quote">"Sakit nəfəs, sakit düşüncə."</h2>

        {/* Seçimlər */}
        <div className="purpose-options">
          <button onClick={() => setSelected('mind')}>🧘‍♂️ Zehin Huzuru</button>
          <button onClick={() => setSelected('body')}>💪 Bədən Uyumu</button>
          <button onClick={() => setSelected('spirit')}>🌌 Ruhsal Denge</button>
        </div>
      </div>
    );
  }

  // Məşq səhifəsi
  return (
    <div className="app">
      <header className="top">
        <h1>{mode.label}</h1>
      </header>

      <main className="center">
        <div className="circle-wrap">
          <div
            className={`circle ${phase === 'inhale' ? 'inhale' : ''}`}
            style={{ transform: `scale(${scale})` }}
          />
        </div>

        <div className="phase">
          {phase === 'inhale' && 'Nəfəs al'}
          {phase === 'hold' && 'Saxla'}
          {phase === 'exhale' && 'Nəfəsi burax'}
        </div>

        <div className="progress">{Math.round(progress * 100)}%</div>

        <div className="controls">
          <button onClick={() => setRunning((s) => !s)}>
            {running ? 'Dayandır' : 'Başla'}
          </button>
          <button
            onClick={() => {
              setRunning(false);
              reset();
            }}
          >
            Sıfırla
          </button>
          <button
            onClick={() => {
              setRunning(false);
              reset();
              setSelected(null);
            }}
          >
            🔙 Geri
          </button>
        </div>
      </main>
    </div>
  );
}
