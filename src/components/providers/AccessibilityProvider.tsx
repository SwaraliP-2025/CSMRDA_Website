'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type ContrastMode = 'normal' | 'high' | 'colorblind';
export type TextScale = 0.875 | 1 | 1.125;

type AccessibilityState = {
  textScale: TextScale;
  contrast: ContrastMode;
  setTextScale: (scale: TextScale) => void;
  setContrast: (mode: ContrastMode) => void;
};

const AccessibilityContext = createContext<AccessibilityState | null>(null);

const STORAGE_KEY = 'csmrda-a11y';

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [textScale, setTextScaleState] = useState<TextScale>(1);
  const [contrast, setContrastState] = useState<ContrastMode>('normal');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { textScale?: TextScale; contrast?: ContrastMode };
      if (parsed.textScale) setTextScaleState(parsed.textScale);
      if (parsed.contrast) setContrastState(parsed.contrast);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--text-scale', String(textScale));
    document.documentElement.setAttribute('data-contrast', contrast);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ textScale, contrast }));
  }, [textScale, contrast]);

  const setTextScale = useCallback((scale: TextScale) => setTextScaleState(scale), []);
  const setContrast = useCallback((mode: ContrastMode) => setContrastState(mode), []);

  const value = useMemo(
    () => ({ textScale, contrast, setTextScale, setContrast }),
    [textScale, contrast, setTextScale, setContrast]
  );

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error('useAccessibility must be used within AccessibilityProvider');
  return ctx;
}