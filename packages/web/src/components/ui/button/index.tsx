import type { FC, ButtonHTMLAttributes } from 'react';
import { cx } from '@/utils/cx';

type Variant = 'default' | 'secondary' | 'accent' | 'ghost' | 'error';
type Size = 'sm' | 'md';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

const BASE =
  'ui-button inline-flex items-center justify-center gap-2 font-medium border transition-colors duration-75 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus-ring-primary';

const VARIANTS: Record<Variant, string> = {
  default: 'primary-button border-transparent',
  secondary: 'bg-surface-card hover:bg-surface-soft text-foreground border-border-strong',
  accent: 'bg-info-surface hover:bg-info-surface text-info-fg border-info-border',
  ghost: 'bg-transparent hover:bg-surface-soft text-body border-transparent',
  error: 'bg-transparent hover:bg-danger-surface text-danger-fg border-danger-border'
};

// md is the default and stays at 44px — the minimum touch target at the table.
const SIZES: Record<Size, string> = {
  sm: 'min-h-9 px-3 text-[13px]',
  md: 'min-h-11 px-4 text-sm'
};

const Button: FC<ButtonProps> = ({
  variant = 'default',
  size = 'md',
  fullWidth = false,
  className,
  children,
  ...props
}) => (
  <button
    className={cx(BASE, VARIANTS[variant], SIZES[size], fullWidth && 'w-full', className)}
    {...props}
  >
    {children}
  </button>
);

export default Button;
