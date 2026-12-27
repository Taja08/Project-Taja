import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type OneButtonVariant = 'primary' | 'tonal' | 'ghost';
export type OneButtonSize = 'sm' | 'md' | 'lg';
export type OneButtonTone = 'accent' | 'danger';

export interface OneButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: OneButtonVariant;
  size?: OneButtonSize;
  tone?: OneButtonTone;
  fullWidth?: boolean;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  loading?: boolean;
  children: ReactNode;
}

const SIZE_CLASSES: Record<OneButtonSize, string> = {
  sm: 'h-9 px-4 text-[0.84rem] gap-1.5',
  md: 'h-11 px-5 text-[0.92rem] gap-2',
  lg: 'h-12 px-6 text-[0.98rem] gap-2.5',
};

function getVariantClasses(variant: OneButtonVariant, tone: OneButtonTone): string {
  if (tone === 'danger') {
    switch (variant) {
      case 'primary':
        return 'bg-[var(--one-danger)] text-white hover:brightness-95 active:brightness-90';
      case 'tonal':
        return 'bg-[var(--one-danger-soft)] text-[var(--one-danger)] hover:brightness-95';
      case 'ghost':
        return 'bg-transparent text-[var(--one-danger)] hover:bg-[var(--one-danger-soft)]';
    }
  }

  switch (variant) {
    case 'primary':
      return 'bg-[var(--one-accent)] text-[var(--one-on-accent)] hover:bg-[var(--one-accent-hover)]';
    case 'tonal':
      return 'bg-[var(--one-accent-soft)] text-[var(--one-accent-text)] hover:brightness-95';
    case 'ghost':
      return 'bg-transparent text-[var(--one-text-primary)] hover:bg-[var(--one-bg-hover)] active:bg-[var(--one-bg-pressed)]';
  }
}

export function OneButton({
  variant = 'primary',
  size = 'md',
  tone = 'accent',
  fullWidth = false,
  icon,
  trailingIcon,
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  children,
  ...rest
}: OneButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold tracking-[-0.01em] select-none transition-all duration-[var(--one-duration-fast)] ease-[var(--one-ease-spring)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--one-accent)] ${
        SIZE_CLASSES[size]
      } ${getVariantClasses(variant, tone)} ${fullWidth ? 'w-full' : ''} ${
        isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer active:scale-[0.96]'
      } ${className}`}
      {...rest}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        icon && <span className="inline-flex shrink-0 items-center">{icon}</span>
      )}
      <span>{children}</span>
      {!loading && trailingIcon && <span className="inline-flex shrink-0 items-center">{trailingIcon}</span>}
    </button>
  );
}
