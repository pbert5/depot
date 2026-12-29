import type { FC, ReactNode } from 'react';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { depot } from '@depot/core';
import { offlineStorage } from '@/data/offline-storage';
import { DEFAULT_SETTINGS, mergeSettingsWithDefaults } from '@/constants/settings';
import { applyAppearance, applyTheme } from '@/utils/theme';

export interface SettingsContextType {
  settings: depot.Settings;
  saveFailed: boolean;
  updateSettings: (settings: depot.Settings) => Promise<void>;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

interface SettingsProviderProps {
  children: ReactNode;
}

export const SettingsProvider: FC<SettingsProviderProps> = ({ children }) => {
  const [settings, setSettings] = useState<depot.Settings>(DEFAULT_SETTINGS);
  const [saveFailed, setSaveFailed] = useState(false);
  const changed = useRef(false);

  useEffect(() => {
    offlineStorage
      .getSettings()
      .then((stored) => {
        if (stored && !changed.current) {
          setSettings(mergeSettingsWithDefaults(stored));
        }
      })
      .catch((error) => console.warn('Failed to load settings from IndexedDB:', error));
  }, []);

  useEffect(() => {
    applyAppearance(settings.appearance ?? DEFAULT_SETTINGS.appearance);
  }, [settings.appearance]);

  // Lets CSS hide fluff baked into rich-text HTML (e.g. `.ShowFluff` sub-ability legends).
  useEffect(() => {
    document.documentElement.classList.toggle('hide-fluff', settings.showFluff === false);
  }, [settings.showFluff]);

  // `.dark` class strategy — follows the OS while the setting is 'system'.
  useEffect(() => {
    const theme = settings.theme ?? 'system';
    applyTheme(theme);

    if (theme !== 'system') return;

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyTheme('system');
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [settings.theme]);

  const updateSettings = useCallback(async (next: depot.Settings) => {
    const merged = mergeSettingsWithDefaults(next);
    changed.current = true;
    // Apply immediately while IndexedDB commits the change (including slider input).
    setSettings(merged);
    setSaveFailed(false);
    try {
      await offlineStorage.setSettings(merged);
    } catch (error) {
      setSaveFailed(true);
      console.error('Failed to save settings to IndexedDB:', error);
    }
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, saveFailed }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettingsContext = (): SettingsContextType => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettingsContext must be used within a SettingsProvider');
  }
  return context;
};

export default SettingsContext;
