import React, { createContext, useContext, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';

const CALM_MODE_STORAGE_KEY = 'disaster_ready_calm_mode';

interface CalmModeContextValue {
  isCalmMode: boolean;
  prefersReducedMotion: boolean;
  toggleCalmMode: () => void;
  setCalmMode: (value: boolean) => void;
}

const CalmModeContext = createContext<CalmModeContextValue | null>(null);

export function CalmModeProvider({ children }: { children: React.ReactNode }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [userCalmOverride, setUserCalmOverride] = useState<boolean | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const stored = window.localStorage.getItem(CALM_MODE_STORAGE_KEY);
      if (stored === 'true') return true;
      if (stored === 'false') return false;
      return null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const isCalmMode = userCalmOverride !== null ? userCalmOverride : prefersReducedMotion;

  useEffect(() => {
    const root = document.documentElement;
    if (isCalmMode) {
      root.classList.add('calm-mode');
    } else {
      root.classList.remove('calm-mode');
    }
  }, [isCalmMode]);

  const setCalmMode = (value: boolean) => {
    setUserCalmOverride(value);
    try {
      window.localStorage.setItem(CALM_MODE_STORAGE_KEY, String(value));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const toggleCalmMode = () => {
    setCalmMode(!isCalmMode);
  };

  return (
    <CalmModeContext.Provider
      value={{
        isCalmMode,
        prefersReducedMotion,
        toggleCalmMode,
        setCalmMode,
      }}
    >
      <MotionConfig reducedMotion={isCalmMode ? 'always' : 'user'}>
        {children}
      </MotionConfig>
    </CalmModeContext.Provider>
  );
}

export function useCalmMode(): CalmModeContextValue {
  const ctx = useContext(CalmModeContext);
  if (!ctx) {
    throw new Error('useCalmMode must be used within a CalmModeProvider');
  }
  return ctx;
}
