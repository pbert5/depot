import type { depot } from '@depot/core';

export const MATERIAL: depot.Appearance = {
  accent: '#7154b5',
  tint: 5,
  radius: 20,
  density: 'standard',
  font: 'roboto',
  scale: 100,
  navigation: 'tonal',
  cards: 'outlined',
  buttons: 'filled',
  buttonShape: 'pill',
  icons: 'tonal',
  fields: 'outlined',
  chips: 'rounded',
  tabs: 'underline',
  switches: 'standard',
  stats: 'tonal',
  tables: 'lined',
  shortcuts: 'varied',
  headings: 'title',
  banner: 'sentinel'
};

export const BUILT_IN_THEMES: Record<string, depot.Appearance> = {
  'Material 3': MATERIAL,
  Soft: {
    ...MATERIAL,
    accent: '#008779',
    tint: 10,
    radius: 28,
    density: 'roomy',
    cards: 'filled',
    buttons: 'tonal',
    chips: 'pill',
    fields: 'pill',
    tabs: 'tonal',
    navigation: 'filled',
    switches: 'check',
    tables: 'tonal',
    shortcuts: 'accent'
  },
  Tactical: {
    ...MATERIAL,
    accent: '#e86b23',
    tint: 0,
    radius: 4,
    density: 'compact',
    font: 'readable',
    buttonShape: 'square',
    chips: 'square',
    headings: 'mono',
    stats: 'stripe',
    navigation: 'rail',
    icons: 'outlined',
    banner: 'classic',
    tables: 'striped',
    shortcuts: 'plain'
  }
};

export const DEFAULT_SETTINGS: Required<depot.Settings> = {
  showForgeWorld: false,
  showLegends: false,
  showUnaligned: false,
  showFluff: true,
  includeWargearOnExport: true,
  useNativeShare: true,
  theme: 'system',
  appearance: MATERIAL,
  savedThemes: []
};

const normalizeAppearance = (stored?: depot.Appearance): depot.Appearance => {
  const value = { ...MATERIAL, ...stored };
  for (const [key, min, max] of [
    ['radius', 0, 32],
    ['tint', 0, 15],
    ['scale', 90, 120]
  ] as const) {
    if (!Number.isFinite(value[key]) || value[key] < min || value[key] > max) {
      value[key] = MATERIAL[key];
    }
  }
  if (!/^#[0-9a-f]{6}$/i.test(value.accent)) value.accent = MATERIAL.accent;
  return value;
};

export const mergeSettingsWithDefaults = (
  settings?: depot.Settings | null
): Required<depot.Settings> => ({
  ...DEFAULT_SETTINGS,
  ...(settings ?? {}),
  appearance: normalizeAppearance(settings?.appearance),
  savedThemes: settings?.savedThemes ?? []
});
