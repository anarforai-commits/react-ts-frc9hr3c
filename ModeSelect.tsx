import * as React from 'react';
import { MODES, type ModeKey } from './modes';

type Props = {
  value: ModeKey;
  onChange: (v: ModeKey) => void;
  disabled?: boolean;
};

export default function ModeSelect({ value, onChange, disabled }: Props) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const current = MODES[value];

  return (
    <div className={`select ${disabled ? 'is-disabled' : ''}`} ref={ref}>
      <button
        className="select-btn"
        onClick={() => !disabled && setOpen(o => !o)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {current.label}
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
          <path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>

      {open && (
        <div className="select-menu" role="listbox">
          {Object.values(MODES).map(m => (
            <div
              key={m.key}
              role="option"
              aria-selected={m.key === value}
              className={`select-item ${m.key === value ? 'active' : ''}`}
              onClick={() => { onChange(m.key as ModeKey); setOpen(false); }}
            >
              {m.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
