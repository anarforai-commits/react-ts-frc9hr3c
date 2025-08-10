import * as React from 'react';
import type { Mode, Phase } from './modes';

export function useBreathing(mode: Mode | null, running: boolean) {
  const [phaseIndex, setPhaseIndex] = React.useState(0);
  const [progress, setProgress] = React.useState(0);

  // Əgər mode yoxdursa, təhlükəsiz dəyərlər
  const phase: Phase = mode ? mode.pattern[phaseIndex].phase : 'inhale';
  const duration = mode ? mode.pattern[phaseIndex].seconds : 1;

  const reset = React.useCallback(() => {
    setPhaseIndex(0);
    setProgress(0);
  }, []);

  // Mode dəyişəndə sıfırla
  React.useEffect(() => {
    reset();
  }, [mode, reset]);

  // Timer
  React.useEffect(() => {
    if (!running || !mode) return;

    setProgress(0);
    const start = Date.now();

    const tick = () => {
      const elapsed = (Date.now() - start) / 1000;
      const pct = Math.min(elapsed / duration, 1);
      setProgress(pct);

      if (pct >= 1) {
        setPhaseIndex((prev) => (prev + 1) % mode.pattern.length);
      }
    };

    const id = setInterval(tick, 50);
    return () => clearInterval(id);
  }, [running, mode, duration, phaseIndex]);

  return { phase, progress, reset };
}
