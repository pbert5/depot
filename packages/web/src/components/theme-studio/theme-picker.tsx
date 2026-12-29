import { Sun, Moon, Monitor } from 'lucide-react';
import type { depot } from '@depot/core';
import { Choices } from './choices';

const icons = { light: Sun, system: Monitor, dark: Moon };

interface Props {
  value: depot.Theme;
  onChange: (theme: depot.Theme) => void;
  inStudio?: boolean;
}

const ThemePicker = ({ value, onChange, inStudio }: Props) => (
  <Choices
    label={inStudio ? 'Color mode' : 'Theme'}
    hideLabel={!inStudio}
    testId={inStudio ? 'studio-mode' : 'theme'}
    options={['light', 'system', 'dark']}
    value={value}
    onChange={onChange}
    render={(option) => {
      const Icon = icons[option];
      return (
        <>
          <Icon size={16} aria-hidden />
          {option}
        </>
      );
    }}
  />
);

export default ThemePicker;
