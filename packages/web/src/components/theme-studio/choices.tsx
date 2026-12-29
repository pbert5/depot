import type { CSSProperties, ReactNode } from 'react';

interface ChoiceProps<T extends string> {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  render?: (value: T) => ReactNode;
  hideLabel?: boolean;
  testId?: string;
}

export const Choices = <T extends string>({
  label,
  options,
  value,
  onChange,
  render,
  hideLabel,
  testId
}: ChoiceProps<T>) => (
  <fieldset data-testid={testId}>
    <legend className={hideLabel ? 'sr-only' : 'studio-label'}>{label}</legend>
    <div className="studio-choices">
      {options.map((option) => (
        <label key={option}>
          <input
            className="sr-only"
            type="radio"
            name={label}
            value={option}
            checked={value === option}
            onChange={() => onChange(option)}
            data-testid={testId && `${testId}-${option}`}
          />
          {render ? render(option) : option}
        </label>
      ))}
    </div>
  </fieldset>
);

interface SliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max: number;
  step?: number;
  unit: string;
}

export const Slider = ({ label, value, onChange, min = 0, max, step = 1, unit }: SliderProps) => (
  <label className="studio-slider">
    <span className="studio-label">
      {label}
      <span>
        {value}
        {unit}
      </span>
    </span>
    <input
      type="range"
      aria-label={label}
      min={min}
      max={max}
      step={step}
      value={value}
      style={{ '--progress': `${(100 * (value - min)) / (max - min)}%` } as CSSProperties}
      aria-valuetext={`${value}${unit}`}
      onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
    />
  </label>
);
