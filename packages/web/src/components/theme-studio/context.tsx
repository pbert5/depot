import { createContext, useContext, useState, type ReactNode } from 'react';

const STORAGE_KEY = 'depot-studio-dismissed';
export type StudioTab = 'Theme' | 'Elements' | 'Saved';

interface StudioState {
  open: boolean | undefined;
  setOpen: (open: boolean) => void;
  tab: StudioTab;
  setTab: (tab: StudioTab) => void;
}

const StudioContext = createContext<StudioState | null>(null);

export const ThemeStudioProvider = ({ children }: { children: ReactNode }) => {
  // Only show the studio automatically on a wide Home page, until dismissed.
  const [open, setVisible] = useState<boolean | undefined>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) ? false : undefined;
    } catch {
      return undefined;
    }
  });
  const [tab, setTab] = useState<StudioTab>('Theme');
  const setOpen = (next: boolean) => {
    setVisible(next);
    if (!next) {
      try {
        localStorage.setItem(STORAGE_KEY, 'true');
      } catch {
        // Session-only preference when storage is blocked.
      }
    }
  };

  return (
    <StudioContext.Provider value={{ open, setOpen, tab, setTab }}>
      {children}
    </StudioContext.Provider>
  );
};

export const useThemeStudio = () => {
  const studio = useContext(StudioContext);
  if (!studio) throw new Error('useThemeStudio must be used inside ThemeStudioProvider');
  return studio;
};
