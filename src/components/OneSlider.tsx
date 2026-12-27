import { useId } from 'react';

export interface OneSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  valueLabel?: string;
  showRangeLabels?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function OneSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  valueLabel,
  showRangeLabels = false,
  disabled = false,
  ariaLabel,
  className = '',
}: OneSliderProps) {
  const inputId = useId();
  const safeSpan = Math.max(1, max - min);
  const clamped = Math.min(max, Math.max(min, value));
  const percent = ((clamped - min) / safeSpan) * 100;

  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      {(label || valueLabel) && (
        <div className="flex items-center justify-between gap-3">
          {label ? (
            <label
              htmlFor={inputId}
              className="text-[0.9rem] font-medium text-[var(--one-text-primary)]"
            >
              {label}
            </label>
          ) : (
            <span />
          )}
          <span className="rounded-full bg-[var(--one-accent-soft)] px-2.5 py-0.5 text-[0.8125rem] font-semibold tabular-nums text-[var(--one-accent-text)]">
            {valueLabel ?? clamped}
          </span>
        </div>
      )}

      <div className="group/slider relative flex h-8 items-center select-none">
        {/* Thick rounded One UI track */}
        <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-[var(--one-bg-control)]">
          <div
            className="h-full rounded-full bg-[var(--one-accent)] transition-[width] duration-75 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Thumb */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--one-accent)] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.20)] transition-transform duration-[var(--one-duration-fast)] ease-[var(--one-ease-spring)] ${
            disabled
              ? 'opacity-60'
              : 'group-hover/slider:scale-110 group-active/slider:scale-115'
          }`}
          style={{ left: `${percent}%` }}
        />

        {/* Accessible native range input overlay */}
        <input
          id={inputId}
          type="range"
          min={min}
          max={max}
          step={step}
          value={clamped}
          disabled={disabled}
          aria-label={!label ? ariaLabel ?? 'Slider' : undefined}
          onChange={(event) => onChange(Number(event.target.value))}
          className={`absolute inset-0 h-full w-full opacity-0 ${
            disabled ? 'cursor-not-allowed' : 'cursor-pointer'
          }`}
        />
      </div>

      {showRangeLabels && (
        <div className="flex justify-between text-[0.75rem] font-medium tabular-nums text-[var(--one-text-tertiary)]">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      )}
    </div>
  );
}
