export interface FocusTimerRingProps {
  secondsLeft: number;
  progressRatio: number;
  presetLabel: string;
  isRunning: boolean;
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function FocusTimerRing({
  secondsLeft,
  progressRatio,
  presetLabel,
  isRunning,
}: FocusTimerRingProps) {
  const size = 236;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progressRatio);

  return (
    <div className="relative mx-auto flex h-[236px] w-[236px] items-center justify-center select-none">
      {/* Subtle ambient glow behind the active ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full transition-opacity duration-[var(--one-duration-slow)] ease-[var(--one-ease-spring)]"
        style={{
          background: 'radial-gradient(circle, var(--one-accent-soft) 0%, transparent 70%)',
          opacity: isRunning ? 0.95 : 0.45,
        }}
      />

      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--one-bg-subtle)"
          strokeWidth={strokeWidth}
        />

        {/* Active progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--one-accent)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{
            transition: 'stroke-dashoffset 450ms var(--one-ease-spring), stroke 260ms var(--one-ease-spring)',
          }}
        />
      </svg>

      {/* Center Readout */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="mb-1.5 rounded-full bg-[var(--one-accent-soft)] px-3 py-0.5 text-[0.75rem] font-semibold tracking-[0.02em] text-[var(--one-accent-text)]">
          {presetLabel}
        </span>

        <div
          aria-live="polite"
          className="text-[3rem] leading-none font-bold tracking-[-0.04em] tabular-nums text-[var(--one-text-primary)]"
        >
          {formatClock(secondsLeft)}
        </div>

        <span className="mt-2 flex items-center gap-1.5 text-[0.8rem] font-medium text-[var(--one-text-secondary)]">
          <span
            className={`h-2 w-2 rounded-full transition-colors ${
              isRunning ? 'animate-pulse bg-[var(--one-accent)]' : 'bg-[var(--one-text-tertiary)]'
            }`}
          />
          {isRunning ? 'Session active' : progressRatio > 0 ? 'Paused' : 'Ready to start'}
        </span>
      </div>
    </div>
  );
}
