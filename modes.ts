export type Phase = 'inhale' | 'hold' | 'exhale';
export type ModeKey = 'mind' | 'body' | 'spirit';

export type Mode = {
  key: ModeKey;
  label: string;
  pattern: Array<{ phase: Phase; seconds: number }>;
};

// Nəfəs məşqi rejimləri (fərqli məqsədlər üçün)
export const MODES: Record<ModeKey, Mode> = {
  mind: {
    key: 'mind',
    label: '🧘‍♂️ Zehin Huzuru',
    pattern: [
      { phase: 'inhale', seconds: 4 },
      { phase: 'hold',   seconds: 4 },
      { phase: 'exhale', seconds: 6 },
    ],
  },
  body: {
    key: 'body',
    label: '💪 Bədən Uyumu',
    pattern: [
      { phase: 'inhale', seconds: 5 },
      { phase: 'hold',   seconds: 2 },
      { phase: 'exhale', seconds: 5 },
    ],
  },
  spirit: {
    key: 'spirit',
    label: '🌌 Ruhsal Denge',
    pattern: [
      { phase: 'inhale', seconds: 6 },
      { phase: 'hold',   seconds: 6 },
      { phase: 'exhale', seconds: 6 },
    ],
  },
};
