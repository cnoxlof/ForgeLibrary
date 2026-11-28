import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type AccentPreset = {
  id: string;
  label: string;
  color: string;
  soft: string;
  border: string;
  text: string;
};

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: 'purple',
    label: 'Indigo',
    color: '#7C6FE6',
    soft: 'rgba(124, 111, 230, 0.14)',
    border: 'rgba(124, 111, 230, 0.35)',
    text: '#A99DFF',
  },
  {
    id: 'blue',
    label: 'Blue',
    color: '#5B8DEF',
    soft: 'rgba(91, 141, 239, 0.14)',
    border: 'rgba(91, 141, 239, 0.35)',
    text: '#8FB4FF',
  },
  {
    id: 'green',
    label: 'Green',
    color: '#5BB58A',
    soft: 'rgba(91, 181, 138, 0.14)',
    border: 'rgba(91, 181, 138, 0.35)',
    text: '#86D9B4',
  },
  {
    id: 'amber',
    label: 'Amber',
    color: '#D8A657',
    soft: 'rgba(216, 166, 87, 0.14)',
    border: 'rgba(216, 166, 87, 0.35)',
    text: '#E9C68A',
  },
  {
    id: 'mono',
    label: 'Mono',
    color: '#9A9AA2',
    soft: 'rgba(154, 154, 162, 0.14)',
    border: 'rgba(154, 154, 162, 0.35)',
    text: '#C2C2C8',
  },
];

export type Density = 'comfortable' | 'compact';

type ThemeState = {
  accent: AccentPreset;
  setAccent: (id: string) => void;
  density: Density;
  setDensity: (d: Density) => void;
};

const ThemeContext = createContext<ThemeState | null>(null);

const STORAGE_KEY = 'forgelibrary-theme';

type Stored = { accentId?: string; density?: Density };

function applyAccent(p: AccentPreset) {
  const root = document.documentElement;
  root.style.setProperty('--accent', p.color);
  root.style.setProperty('--accent-soft', p.soft);
  root.style.setProperty('--accent-border', p.border);
  root.style.setProperty('--accent-text', p.text);
}

function applyDensity(d: Density) {
  document.documentElement.dataset.density = d;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [accent, setAccentState] = useState<AccentPreset>(() => {
    let stored: Stored = {};
    try {
      stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Stored;
    } catch {
      stored = {};
    }
    return (
      ACCENT_PRESETS.find((p) => p.id === stored.accentId) ?? ACCENT_PRESETS[0]
    );
  });
  const [density, setDensityState] = useState<Density>(() => {
    let stored: Stored = {};
    try {
      stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Stored;
    } catch {
      stored = {};
    }
    return stored.density ?? 'comfortable';
  });

  useEffect(() => {
    applyAccent(accent);
  }, [accent]);

  useEffect(() => {
    applyDensity(density);
  }, [density]);

  const setAccent = (id: string) => {
    const found = ACCENT_PRESETS.find((p) => p.id === id);
    if (found) setAccentState(found);
  };
  const setDensity = (d: Density) => setDensityState(d);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ accentId: accent.id, density }),
      );
    } catch {
      /* ignore */
    }
  }, [accent, density]);

  const value = useMemo(
    () => ({ accent, setAccent, density, setDensity }),
    [accent, density],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeState {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
