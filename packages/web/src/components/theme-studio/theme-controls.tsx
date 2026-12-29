import { Check, Pipette } from 'lucide-react';
import type { depot } from '@depot/core';
import { BUILT_IN_THEMES, MATERIAL } from '@/constants/settings';
import { Choices, Slider } from './choices';
import ThemePicker from './theme-picker';

const SWATCHES: Record<string, string> = {
  Violet: MATERIAL.accent,
  Blue: '#4266c6',
  Teal: '#008779',
  Green: '#52843d',
  Gold: '#c78b21',
  Orange: '#e86b23',
  Rose: '#c84671'
};

export interface ControlProps {
  value: depot.Appearance;
  change: (patch: Partial<depot.Appearance>) => void;
}

interface Props extends ControlProps {
  theme: depot.Theme;
  setTheme: (theme: depot.Theme) => void;
}

const ColorPicker = ({ value, change }: ControlProps) => {
  const selected = Object.keys(SWATCHES).find((name) => SWATCHES[name] === value.accent);
  return (
    <fieldset>
      <legend className="studio-label">
        Accent color<span>{selected ?? value.accent.toUpperCase()}</span>
      </legend>
      <div className="studio-colors">
        {Object.entries(SWATCHES).map(([name, color]) => (
          <button
            key={name}
            type="button"
            title={name}
            aria-label={name}
            aria-pressed={selected === name}
            style={{ backgroundColor: color }}
            onClick={() => change({ accent: color })}
          >
            {selected === name && <Check size={18} strokeWidth={3} />}
          </button>
        ))}
        <label className="custom-color" title="Custom accent color" data-selected={!selected}>
          <Pipette size={16} aria-hidden />
          <input
            type="color"
            value={value.accent}
            aria-label="Custom accent color"
            onChange={(event) => change({ accent: event.target.value })}
          />
        </label>
      </div>
    </fieldset>
  );
};

export const matchesAppearance = (appearance: depot.Appearance, preset: depot.Appearance) =>
  (Object.keys(MATERIAL) as (keyof depot.Appearance)[]).every(
    (key) => appearance[key] === preset[key]
  );

const ThemeControls = ({ value, change, theme, setTheme }: Props) => (
  <>
    <fieldset>
      <legend className="studio-label">Presets</legend>
      <div className="grid grid-cols-3 gap-2">
        {Object.entries(BUILT_IN_THEMES).map(([name, preset]) => {
          const active = matchesAppearance(value, preset);
          return (
            <button
              type="button"
              key={name}
              aria-pressed={active}
              className="studio-preset"
              onClick={() => change(preset)}
            >
              <span className="preset-picture" data-preset={name} aria-hidden="true">
                <span className="preset-navigation" />
                <span className="preset-content">
                  <i />
                  <i />
                  <i />
                </span>
                {active && (
                  <span className="preset-check">
                    <Check size={13} strokeWidth={3} />
                  </span>
                )}
              </span>
              {name}
            </button>
          );
        })}
      </div>
    </fieldset>
    <ThemePicker inStudio value={theme} onChange={setTheme} />
    <ColorPicker value={value} change={change} />
    <Slider
      label="Surface tint"
      unit="%"
      value={value.tint}
      max={15}
      onChange={(tint) => change({ tint })}
    />
    <Slider
      label="Corner radius"
      unit="px"
      value={value.radius}
      max={32}
      onChange={(radius) => change({ radius })}
    />
    <Choices
      label="Density"
      options={['compact', 'standard', 'roomy']}
      value={value.density}
      onChange={(density) => change({ density })}
    />
    <Choices
      label="Typeface"
      options={['roboto', 'readable', 'system']}
      value={value.font}
      onChange={(font) => change({ font })}
    />
    <Slider
      label="Text size"
      unit="%"
      min={90}
      max={120}
      step={5}
      value={value.scale}
      onChange={(scale) => change({ scale })}
    />
  </>
);
export default ThemeControls;
