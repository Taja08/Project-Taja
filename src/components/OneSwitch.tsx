import { useId } from 'react';

export interface OneSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
}

export function OneSwitch({
  checked,
  onChange,
  disabled = false,
  label,
  description,
  ariaLabel,
  className = '',
}: OneSwitchProps) {
  const labelId = useId();
  const descriptionId = useId();

  const toggle = () => {
    if (!disabled) {
      onChange(!checked);
    }
  };

  const control = (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={!label ? ariaLabel ?? 'Toggle switch' : undefined}
      aria-labelledby={label ? labelId : undefined}
      aria-describedby={description ? descriptionId : undefined}
      disabled={disabled}
      onClick={toggle}
      className={`group/switch relative inline-flex h-[30px] w-[52px] shrink-0 items-center rounded-full p-[3px] transition-colors duration-[var(--one-duration-normal)] ease-[var(--one-ease-spring)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--one-accent)] ${
        checked ? 'bg-[var(--one-accent)]' : 'bg-[var(--one-bg-control)]'
      } ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer active:scale-[0.95]'}`}
    >
      <span
        aria-hidden="true"
        className={`h-[24px] w-[24px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.22)] transition-all duration-[var(--one-duration-normal)] ease-[var(--one-ease-spring)] ${
          checked
            ? 'translate-x-[22px] group-active/switch:translate-x-[19px] group-active/switch:w-[27px]'
            : 'translate-x-0 group-active/switch:w-[27px]'
        }`}
      />
    </button>
  );

  if (!label) {
    return <div className={className}>{control}</div>;
  }

  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <div className="min-w-0 flex-1">
        <div id={labelId} className="text-[0.9375rem] font-medium text-[var(--one-text-primary)]">
          {label}
        </div>
        {description && (
          <div id={descriptionId} className="mt-0.5 text-[0.8125rem] text-[var(--one-text-secondary)]">
            {description}
          </div>
        )}
      </div>
      {control}
    </div>
  );
}
