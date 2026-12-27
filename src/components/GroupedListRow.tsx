import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

export interface GroupedListRowProps {
  /** Primary row label. */
  title: string;
  /** Optional secondary line below the title. */
  subtitle?: string;
  /** Optional leading icon or badge element. */
  leading?: ReactNode;
  /** Optional trailing status text, badge, or interactive control (e.g. OneSwitch). */
  trailing?: ReactNode;
  /** Displays a subtle One UI chevron indicator on the right edge. */
  chevron?: boolean;
  /** Makes the entire row clickable with tactile hover and press-scale feedback. */
  onClick?: () => void;
  disabled?: boolean;
  /** Highlights the title in semantic danger color for destructive actions. */
  destructive?: boolean;
  /** Controls the bottom inset divider; auto-suppressed on the last row inside FocusCard(grouped). */
  showDivider?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function GroupedListRow({
  title,
  subtitle,
  leading,
  trailing,
  chevron = false,
  onClick,
  disabled = false,
  destructive = false,
  showDivider = true,
  className = '',
  ariaLabel,
}: GroupedListRowProps) {
  const isInteractive = typeof onClick === 'function' && !disabled;

  const content = (
    <div className="flex w-full items-center gap-3.5 px-5 py-3.5 text-left">
      {leading && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[13px] bg-[var(--one-bg-subtle)] text-[var(--one-text-primary)]">
          {leading}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div
          className={`truncate text-[0.95rem] leading-snug font-medium ${
            destructive
              ? 'text-[var(--one-danger)]'
              : disabled
                ? 'text-[var(--one-text-tertiary)]'
                : 'text-[var(--one-text-primary)]'
          }`}
        >
          {title}
        </div>
        {subtitle && (
          <div className="mt-0.5 line-clamp-2 text-[0.8125rem] leading-snug text-[var(--one-text-secondary)]">
            {subtitle}
          </div>
        )}
      </div>

      {(trailing || chevron) && (
        <div className="ml-2 flex shrink-0 items-center gap-2">
          {trailing}
          {chevron && (
            <ChevronRight
              className="h-4 w-4 text-[var(--one-text-tertiary)] transition-transform duration-[var(--one-duration-fast)] ease-[var(--one-ease-spring)] group-hover/row:translate-x-0.5"
              aria-hidden="true"
            />
          )}
        </div>
      )}
    </div>
  );

  return (
    <div data-one-grouped-row="" className={`relative ${className}`}>
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={`group/row block w-full transition-all duration-[var(--one-duration-fast)] ease-[var(--one-ease-spring)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--one-accent)] ${
            isInteractive
              ? 'cursor-pointer hover:bg-[var(--one-bg-hover)] active:scale-[0.992] active:bg-[var(--one-bg-pressed)]'
              : 'cursor-not-allowed opacity-60'
          }`}
        >
          {content}
        </button>
      ) : (
        <div className={disabled ? 'opacity-60' : ''}>{content}</div>
      )}

      {showDivider && (
        <div
          data-one-row-divider=""
          aria-hidden="true"
          className={`h-px bg-[var(--one-divider)] ${leading ? 'ml-[70px] mr-5' : 'mx-5'}`}
        />
      )}
    </div>
  );
}
