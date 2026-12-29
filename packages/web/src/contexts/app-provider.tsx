import type { FC, ReactNode } from 'react';
import { FactionsProvider } from './factions/context';
import { ProfileProvider } from './profile/context';
import { SettingsProvider } from './settings/context';
import { ToastProvider } from './toast/context';
import { ThemeStudioProvider } from '@/components/theme-studio/context';

/** Factions + Settings + Toast. Roster is mounted separately (it needs Toast). */
export const AppProvider: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <ProfileProvider>
      <FactionsProvider>
        <SettingsProvider>
          <ThemeStudioProvider>
            <ToastProvider>{children}</ToastProvider>
          </ThemeStudioProvider>
        </SettingsProvider>
      </FactionsProvider>
    </ProfileProvider>
  );
};

export default AppProvider;
